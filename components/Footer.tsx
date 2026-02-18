
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
          <div>
            <h3 className="text-white font-bold mb-4">Palácio Paranaguá</h3>
            <p className="text-sm leading-relaxed">
              Praça J.J. Seabra, S/N – Centro<br />
              CEP: 45653-280<br />
              Ilhéus – Bahia
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Atendimento</h3>
            <p className="text-sm leading-relaxed">
              Segunda a Sexta<br />
              08:00 às 14:00<br />
              sefaz@ilheus.ba.gov.br
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Links Úteis</h3>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-white">Código Tributário Municipal</a></li>
              <li><a href="#" className="hover:text-white">Emissão de DAM</a></li>
              <li><a href="#" className="hover:text-white">Consulta Processual</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 text-xs text-center">
          <p>© 2025 Prefeitura Municipal de Ilhéus. Simulador baseado no Decreto regulamentador dos Preços Públicos.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
