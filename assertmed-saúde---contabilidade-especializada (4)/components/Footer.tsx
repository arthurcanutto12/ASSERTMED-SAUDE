import React from 'react';
import Button from './Button';

import { serviceLinks } from '../serviceLinks';

const Footer: React.FC = () => {
  return (
    <footer className="bg-daylight-blue text-white pt-32 pb-12 overflow-hidden relative">
      {/* Decorative lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-transparent to-white/20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* CTA Section */}
        <div className="flex flex-col items-center text-center mb-32">
          
          <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-8 animate-float">
             <div className="w-3 h-3 bg-daylight-green rounded-full shadow-[0_0_20px_#99d98c]"></div>
          </div>

          <h2 className="font-sans text-5xl md:text-7xl mb-6 tracking-tight font-black">
            Foque nos pacientes.
          </h2>
          <p className="text-blue-200 mb-10 max-w-lg text-lg">
            Nós cuidamos da saúde financeira do seu negócio. Agende uma consultoria gratuita hoje mesmo.
          </p>
          <Button 
            variant="primary" 
            className="!px-12 !py-4 font-bold shadow-[0_0_40px_rgba(153,217,140,0.3)] hover:shadow-[0_0_60px_rgba(153,217,140,0.5)]"
            onClick={() => window.open('https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista.', '_blank')}
          >
            Falar com Contador
          </Button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 border-t border-white/5 pt-16 mb-24 text-sm justify-items-start md:justify-items-center">
          <div className="w-full md:w-auto">
            <h4 className="font-bold mb-6 text-white tracking-widest text-xs uppercase">Newsletter</h4>
            <div className="flex gap-2 border-b border-white/20 pb-2 focus-within:border-daylight-green transition-colors">
                <input type="email" placeholder="Seu melhor email" className="bg-transparent outline-none w-full text-white placeholder-white/30"/>
                <button className="text-daylight-green font-bold hover:text-white transition-colors">OK</button>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-white tracking-widest text-xs uppercase">Soluções</h4>
            <ul className="space-y-4 text-blue-200/60">
              <li><a href={`?service=${serviceLinks.aberturaCNPJ}`} className="hover:text-daylight-green transition-colors">Abertura de Empresa</a></li>
              <li><a href={`?service=${serviceLinks.gestaoContabil}`} className="hover:text-daylight-green transition-colors">Gestão Fiscal</a></li>
              <li><a href={`?service=${serviceLinks.certificadoDigital}`} className="hover:text-daylight-green transition-colors">Certificado Digital</a></li>
              <li><a href={`?service=${serviceLinks.regularizacaoCadastral}`} className="hover:text-daylight-green transition-colors">Regularização CNES</a></li>
            </ul>
          </div>
           <div>
            <h4 className="font-bold mb-6 text-white tracking-widest text-xs uppercase">Contato</h4>
            <ul className="space-y-4 text-blue-200/60">
              <li><a href="https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista." target="_blank" className="hover:text-daylight-green transition-colors">WhatsApp</a></li>
              <li><a href="https://www.instagram.com/assertmed.saude/" target="_blank" rel="noopener noreferrer" className="hover:text-daylight-green transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-daylight-green transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-blue-200/40 mb-12 font-medium tracking-wide">
            <div>© 2025 AssertMED Saúde Contabilidade Especializada.</div>
            <div className="flex gap-8 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacidade</a>
                <a href="#" className="hover:text-white transition-colors">Termos</a>
            </div>
        </div>
      </div>

      {/* Giant Text Footer - Outlined */}
      <div className="w-full overflow-hidden leading-none absolute bottom-0 left-0 right-0 opacity-10 pointer-events-none">
        <h1 className="text-[20vw] font-black font-sans text-transparent stroke-text text-center -mb-[5vw] select-none tracking-tighter" style={{WebkitTextStroke: '2px #fff'}}>
          ASSERTMED
        </h1>
      </div>
    </footer>
  );
};

export default Footer;