import React, { useState, useMemo, useEffect } from 'react';
import { CATEGORIES, BRAND_COLORS } from '../constants';
import { SERVICES_DB, FISCAL_CONFIG } from '../data';
import { SimulationItem } from '../types';

const Simulator: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);
  const [selectedServiceDesc, setSelectedServiceDesc] = useState<string | null>(null);
  const [cart, setCart] = useState<SimulationItem[]>([]);
  const [cartPage, setCartPage] = useState(0);
  const [currentItem, setCurrentItem] = useState<Partial<SimulationItem>>({ paramValues: {} });
  const [isExporting, setIsExporting] = useState(false);

  const ITEMS_PER_PAGE = 4;

  // Filtra segmentos baseados na categoria
  const segments = useMemo(() => {
    if (!selectedCategoryId) return [];
    return Array.from(new Set(SERVICES_DB.filter(s => s.category === selectedCategoryId).map(s => s.segment)));
  }, [selectedCategoryId]);

  // Filtra descrições baseadas no segmento
  const uniqueServiceDescriptions = useMemo(() => {
    if (!selectedSegment) return [];
    return Array.from(new Set(
      SERVICES_DB
        .filter(s => s.segment === selectedSegment && s.category === selectedCategoryId)
        .map(s => s.description)
    ));
  }, [selectedSegment, selectedCategoryId]);

  // Variações do serviço selecionado
  const serviceVariants = useMemo(() => {
    if (!selectedServiceDesc) return [];
    return SERVICES_DB.filter(s => s.description === selectedServiceDesc && s.category === selectedCategoryId);
  }, [selectedServiceDesc, selectedCategoryId]);

  // Paginação do Carrinho
  const paginatedCart = useMemo(() => {
    const start = cartPage * ITEMS_PER_PAGE;
    return cart.slice(start, start + ITEMS_PER_PAGE);
  }, [cart, cartPage]);

  const totalPages = Math.ceil(cart.length / ITEMS_PER_PAGE);

  // Lógica de Seleção Automática
  useEffect(() => {
    if (serviceVariants.length > 0) {
      const totalLocations = serviceVariants.reduce((acc, v) => acc + (v.locations?.length || 0), 0);
      
      if (serviceVariants.length === 1 && totalLocations <= 1) {
        const variant = serviceVariants[0];
        setCurrentItem({ 
          service: variant, 
          selectedLocation: variant.locations?.[0] || 'Geral',
          quantity: 1,
          paramValues: {}
        });
      } else if (totalLocations === 0) {
        setCurrentItem({ 
          service: serviceVariants[0], 
          selectedLocation: 'Geral',
          quantity: 1,
          paramValues: {}
        });
      }
    }
  }, [selectedServiceDesc, serviceVariants]);

  const calculateItemTotal = (item: Partial<SimulationItem> | SimulationItem) => {
    if (!item?.service) return 0;
    const { service, quantity, daysOfStay } = item;
    let total = (service.value * (quantity || 1)) * FISCAL_CONFIG.VALOR_UFM;
    
    if (service.variableValue && daysOfStay && daysOfStay > 0) {
      total += (daysOfStay * service.variableValue * FISCAL_CONFIG.VALOR_UFM);
    }
    
    return total;
  };

  const addToCart = () => {
    if (currentItem.service && (currentItem.quantity || 0) > 0) {
      const finalItem = {
        ...currentItem,
        selectedLocation: currentItem.selectedLocation || currentItem.service.locations?.[0] || 'Geral'
      };
      setCart([...cart, finalItem as SimulationItem]);
      setCurrentItem({ paramValues: {} });
      setSelectedServiceDesc(null);
      // Vai para a última página ao adicionar novo item
      setCartPage(Math.floor(cart.length / ITEMS_PER_PAGE));
    }
  };

  const removeFromCart = (indexInPaginated: number) => {
    const actualIndex = (cartPage * ITEMS_PER_PAGE) + indexInPaginated;
    const newCart = cart.filter((_, i) => i !== actualIndex);
    setCart(newCart);
    
    // Ajusta a página se ficar vazia após remoção
    const newTotalPages = Math.ceil(newCart.length / ITEMS_PER_PAGE);
    if (cartPage >= newTotalPages && cartPage > 0) {
      setCartPage(newTotalPages - 1);
    }
  };

  const totalValue = useMemo(() => cart.reduce((a, b) => a + calculateItemTotal(b), 0), [cart]);

  const exportToPDF = async () => {
    if (cart.length === 0) return;
    setIsExporting(true);
    try {
      const { jsPDF } = (window as any).jspdf;
      const doc = new jsPDF();
      const timestamp = new Date().toLocaleString('pt-BR');
      const primaryColor = [0, 80, 161]; 
      doc.setFillColor(248, 250, 252);
      doc.rect(0, 0, 210, 45, 'F');
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.setTextColor(30, 41, 59);
      doc.text(`PREFEITURA MUNICIPAL DE ${FISCAL_CONFIG.CIDADE.toUpperCase()}`, 105, 18, { align: "center" });
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139);
      doc.text(`${FISCAL_CONFIG.ORGAO_EMISSOR.toUpperCase()} - ${FISCAL_CONFIG.ANO_VIGENTE}`, 105, 25, { align: "center" });
      doc.setFontSize(8);
      doc.text(`Simulação gerada em: ${timestamp}`, 105, 32, { align: "center" });
      const tableData = cart.map((item, index) => [
        (index + 1).toString(),
        item.service.description,
        item.selectedLocation || 'Geral',
        `${item.quantity} ${item.service.unit}`,
        `R$ ${calculateItemTotal(item).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`
      ]);
      (doc as any).autoTable({
        startY: 50,
        head: [['#', 'SERVIÇO', 'LOCAL', 'QTD', 'TOTAL']],
        body: tableData,
        headStyles: { fillColor: primaryColor, textColor: [255, 255, 255] },
        styles: { fontSize: 8 }
      });
      const finalY = (doc as any).lastAutoTable.finalY + 15;
      doc.setFontSize(14);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text(`TOTAL: R$ ${totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 200, finalY, { align: "right" });
      doc.save(`simulacao-sefaz-ilheus.pdf`);
    } catch (e) { alert("Erro ao gerar PDF."); } finally { setIsExporting(false); }
  };

  const hasMultipleLocations = useMemo(() => {
    return serviceVariants.reduce((acc, v) => acc + (v.locations?.length || 0), 0) > 1;
  }, [serviceVariants]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
      <div className="lg:col-span-2 space-y-8">
        <section className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden">
          <header className="mb-12">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Cálculo de Taxas {FISCAL_CONFIG.ANO_VIGENTE}</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">Simulador oficial - Prefeitura de Ilhéus</p>
          </header>

          <div className="space-y-12">
            <div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-6">1. Selecione a Categoria</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategoryId(cat.id); setSelectedSegment(null); setSelectedServiceDesc(null); setCurrentItem({ paramValues: {} }); }}
                    style={{ 
                      borderColor: selectedCategoryId === cat.id ? cat.color : '#f1f5f9',
                      backgroundColor: selectedCategoryId === cat.id ? `${cat.color}10` : '#f8fafc',
                      color: selectedCategoryId === cat.id ? cat.color : '#64748b'
                    }}
                    className={`text-left p-5 rounded-3xl border-2 transition-all ${selectedCategoryId === cat.id ? 'shadow-lg ring-4 ring-slate-50' : ''}`}
                  >
                    <span className="text-xs font-black uppercase block">{cat.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {selectedCategoryId && (
              <div className="animate-in fade-in slide-in-from-bottom-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">2. Selecione o Segmento</span>
                <div className="flex flex-wrap gap-2">
                  {segments.map((seg) => (
                    <button
                      key={seg}
                      onClick={() => { setSelectedSegment(seg); setSelectedServiceDesc(null); setCurrentItem({ paramValues: {} }); }}
                      className={`px-6 py-3 rounded-2xl text-xs font-black uppercase transition-all ${selectedSegment === seg ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-50 text-slate-500 border border-slate-100'}`}
                    >
                      {seg}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedSegment && (
              <div className="animate-in fade-in slide-in-from-bottom-2">
                <div className="p-2 bg-slate-50 rounded-3xl mb-8">
                  <select 
                    className="w-full p-5 rounded-2xl bg-white text-sm font-bold text-slate-800 outline-none border-none shadow-sm"
                    onChange={(e) => { setSelectedServiceDesc(e.target.value); setCurrentItem({ paramValues: {} }); }}
                    value={selectedServiceDesc || ""}
                  >
                    <option value="">Escolha o serviço...</option>
                    {uniqueServiceDescriptions.map(desc => <option key={desc} value={desc}>{desc}</option>)}
                  </select>
                </div>

                {selectedServiceDesc && (
                  <div className="space-y-6">
                    {hasMultipleLocations && (
                      <div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Selecione o Local / Variação</span>
                        <div className="grid grid-cols-1 gap-3">
                          {serviceVariants.map(variant => variant.locations?.map(loc => (
                            <button
                              key={`${variant.id}-${loc}`}
                              onClick={() => setCurrentItem({ ...currentItem, service: variant, selectedLocation: loc, quantity: 1 })}
                              className={`p-5 rounded-2xl text-left border-2 transition-all ${currentItem.service?.id === variant.id && currentItem.selectedLocation === loc ? 'border-blue-600 bg-blue-50 text-blue-900' : 'bg-white border-slate-100'}`}
                            >
                              <div className="flex justify-between items-center">
                                <span className="text-xs font-bold uppercase">{loc}</span>
                                <span className="text-sm font-black text-blue-600">R$ {variant.value.toFixed(2)}</span>
                              </div>
                            </button>
                          )))}
                        </div>
                      </div>
                    )}

                    {currentItem.service && (
                      <div className="p-8 bg-blue-50 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-8 border border-blue-100">
                        <div className="w-full md:w-1/2">
                          <label className="block text-[10px] font-black text-blue-900 uppercase mb-2">Qtd ({currentItem.service?.unit})</label>
                          <input 
                            type="number" min="1"
                            className="w-full p-4 rounded-xl bg-white border-none shadow-sm font-black text-blue-900"
                            value={currentItem.quantity || ""}
                            onChange={(e) => setCurrentItem({...currentItem, quantity: Number(e.target.value)})}
                          />
                        </div>
                        <div className="text-center md:text-right">
                          <span className="text-[10px] font-black text-blue-400 uppercase block">Subtotal</span>
                          <span className="text-3xl font-black text-blue-900">R$ {calculateItemTotal(currentItem).toFixed(2)}</span>
                          <button onClick={addToCart} className="block w-full mt-4 bg-blue-900 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
                            Adicionar ao Carrinho
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-white rounded-[3rem] p-10 shadow-2xl sticky top-24 border border-slate-100">
          <h3 className="text-xl font-black text-slate-900 mb-8 pb-4 border-b border-slate-50">Resumo</h3>
          <div className="space-y-4 mb-6 min-h-[300px]">
            {cart.length === 0 ? (
              <div className="flex items-center justify-center h-[300px]">
                <p className="text-xs font-bold text-slate-300 text-center uppercase tracking-widest">Nenhum item adicionado</p>
              </div>
            ) : (
              <>
                {paginatedCart.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 p-5 rounded-3xl border border-slate-100 animate-in fade-in zoom-in-95">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-[10px] font-black text-slate-800 uppercase leading-tight pr-2">{item.service.description}</p>
                      <button onClick={() => removeFromCart(idx)} className="text-slate-300 hover:text-red-500 font-black text-xl leading-none">×</button>
                    </div>
                    <p className="text-[9px] text-blue-600 font-black uppercase">Local: {item.selectedLocation}</p>
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{item.quantity} {item.service.unit}</p>
                      <span className="text-sm font-black text-slate-900">R$ {calculateItemTotal(item).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
                
                {totalPages > 1 && (
                  <div className="flex items-center justify-between pt-4">
                    <button 
                      onClick={() => setCartPage(prev => Math.max(0, prev - 1))}
                      disabled={cartPage === 0}
                      className="p-2 text-[10px] font-black uppercase tracking-tighter text-blue-600 disabled:text-slate-300"
                    >
                      ← Anterior
                    </button>
                    <span className="text-[9px] font-black text-slate-400 uppercase">Página {cartPage + 1} de {totalPages}</span>
                    <button 
                      onClick={() => setCartPage(prev => Math.min(totalPages - 1, prev + 1))}
                      disabled={cartPage === totalPages - 1}
                      className="p-2 text-[10px] font-black uppercase tracking-tighter text-blue-600 disabled:text-slate-300"
                    >
                      Próximo →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="pt-8 border-t border-slate-100 text-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Total Estimado</span>
            <span className="text-4xl font-black text-slate-900 block mb-8">R$ {totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            <button 
              disabled={cart.length === 0 || isExporting}
              onClick={exportToPDF}
              className="w-full bg-blue-600 text-white p-6 rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-700 disabled:opacity-30 transition-all"
            >
              {isExporting ? "Gerando PDF..." : "Gerar PDF Oficial"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulator;