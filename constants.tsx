
import React from 'react';
import { CategoryConfig } from './types';

export const BRAND_COLORS = {
  RED: '#D31C20',
  BLUE: '#0050A1',
  GREEN: '#1F8A2F',
  YELLOW: '#FDB813',
  SLATE: '#64748b'
};

export const CATEGORIES: CategoryConfig[] = [
  { id: 'atos-servicos', title: 'Atos e Serviços', desc: 'Certidões e Protocolos', color: BRAND_COLORS.BLUE, icon: 'atos' },
  { id: 'equipamentos', title: 'Equipamento ou Espaço Público', desc: 'Locação e Ambulantes', color: BRAND_COLORS.YELLOW, icon: 'equipamentos' },
  { id: 'guarda-liberacao', title: 'Pátio e Apreensão', desc: 'Veículos e Animais', color: BRAND_COLORS.RED, icon: 'apreensao' },
  { id: 'obituario', title: 'Obtuário', desc: 'Atos Funerários', color: BRAND_COLORS.BLUE, icon: 'obituario' },
  { id: 'meio-ambiente', title: 'Meio Ambiente', desc: 'Licenças e Podas', color: BRAND_COLORS.GREEN, icon: 'meio-ambiente' }
];

export const PREFEITURA_LOGO = ({ className = "h-12" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <svg viewBox="0 0 100 100" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" rx="8" fill={BRAND_COLORS.RED} />
      <rect x="52" width="48" height="48" rx="8" fill={BRAND_COLORS.BLUE} />
      <rect y="52" width="48" height="48" rx="8" fill={BRAND_COLORS.GREEN} />
      <rect x="52" y="52" width="48" height="48" rx="8" fill={BRAND_COLORS.YELLOW} />
      <path d="M20 20L80 80M80 20L20 80" stroke="white" strokeWidth="4" strokeLinecap="round" />
    </svg>
    <div className="flex flex-col justify-center">
      <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] leading-none mb-1">PREFEITURA DE</span>
      <span className="text-2xl font-black text-slate-900 leading-none tracking-tighter">Ilhéus</span>
      <span className="text-[7px] font-bold text-slate-400 mt-1 uppercase">Secretaria da Fazenda</span>
    </div>
  </div>
);
