import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Simulator from './components/Simulator';
import { BRAND_COLORS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50">
      <Header />
      
      <main className="flex-1 relative overflow-hidden">
        {/* Background Pattern Estilizado (Waves do Brasão) */}
        <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none opacity-[0.03] overflow-hidden z-0">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="waves" x="0" y="0" width="100" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 20Q25 10 50 20T100 20" fill="none" stroke={BRAND_COLORS.BLUE} strokeWidth="2" />
              <path d="M0 30Q25 20 50 30T100 30" fill="none" stroke={BRAND_COLORS.BLUE} strokeWidth="2" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#waves)" />
          </svg>
        </div>

        {/* Hero Section */}
        <section className="relative pt-16 pb-32 z-10">
          <div className="max-w-7xl mx-auto px-4">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 mb-8 animate-in fade-in slide-in-from-left-4 duration-700">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-900">Portal do Cidadão • Ilhéus 2025</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[0.9] mb-8">
                Simulador de <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-900 to-indigo-900">Preços Públicos</span>
              </h1>
              
              <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mb-12 font-medium">
                Consulte as taxas municipais atualizadas. Calcule antecipadamente os valores para licenciamento, uso do solo, serviços funerários e muito mais.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="h-1.5 w-24 rounded-full" style={{ backgroundColor: BRAND_COLORS.RED }}></div>
                <div className="h-1.5 w-24 rounded-full" style={{ backgroundColor: BRAND_COLORS.BLUE }}></div>
                <div className="h-1.5 w-24 rounded-full" style={{ backgroundColor: BRAND_COLORS.GREEN }}></div>
                <div className="h-1.5 w-24 rounded-full" style={{ backgroundColor: BRAND_COLORS.YELLOW }}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Simulator Section */}
        <section className="py-12 -mt-16 relative z-20">
          <div className="max-w-7xl mx-auto px-4">
            <Simulator />
          </div>
        </section>

        {/* Documentation Section - Refatorada para ser Clara/Solar */}
        <section className="py-24 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: BRAND_COLORS.BLUE }}>Informativo Sefaz</span>
                <h2 className="text-4xl font-black mt-4 mb-8 text-slate-900 tracking-tight">Transparência e Eficiência Fiscal</h2>
                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                  Os valores apresentados são baseados na Unidade Fiscal do Município ou valores fixos conforme o decreto vigente. A simulação auxilia o contribuinte na organização de eventos e solicitações formais.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "CRLV Atualizado",
                  "Planta Baixa Assinada",
                  "Contrato Social",
                  "DAM Taxa Sanitária",
                  "Croqui do Local",
                  "Certidão Negativa"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: BRAND_COLORS.GREEN }}>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-16 p-6 bg-blue-50 border border-blue-100 rounded-2xl text-center">
                <p className="text-[11px] font-black text-blue-900 uppercase tracking-widest leading-relaxed">
                  Para emissão oficial de guias (DAM), procure o setor de tributos no Palácio Paranaguá ou acesse o site da prefeitura.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;