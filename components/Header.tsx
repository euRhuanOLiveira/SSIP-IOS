import React from 'react';
import { PREFEITURA_LOGO } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between">
        <PREFEITURA_LOGO className="h-14" />
        
        <div className="flex items-center gap-8">
          <nav className="flex items-center gap-6">
            <a 
              href="https://www.ilheus.ba.gov.br/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs font-bold text-slate-500 hover:text-blue-700 transition-colors uppercase tracking-widest"
            >
              Portal Transparência
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;