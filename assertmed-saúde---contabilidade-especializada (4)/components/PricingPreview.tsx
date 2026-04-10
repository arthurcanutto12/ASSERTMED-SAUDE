import React from 'react';
import Button from './Button';
import { Calculator, ArrowRight } from 'lucide-react';
import { DoodleCalculator, DoodleTarget } from './Doodles';
import FadeIn from './FadeIn';

interface PricingPreviewProps {
  onNavigate?: (page: string) => void;
}

const PricingPreview: React.FC<PricingPreviewProps> = ({ onNavigate }) => {
  return (
    <section id="contact" className="bg-daylight-blue py-32 px-6 relative overflow-hidden text-white transition-all duration-500">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-blue-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      {/* Doodles Background */}
      <div className="absolute bottom-10 left-10 w-40 h-40 text-daylight-green opacity-5 pointer-events-none rotate-12">
        <DoodleCalculator />
      </div>
      <div className="absolute top-20 right-20 w-32 h-32 text-white opacity-5 pointer-events-none -rotate-12">
        <DoodleTarget />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeIn direction="up">
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-daylight-green/50 text-daylight-green text-xs font-bold uppercase tracking-wider mb-6 bg-daylight-green/10">
                <Calculator size={14} />
                Equiparação Hospitalar
            </div>
            
            <h2 className="font-sans text-4xl md:text-6xl mb-8 leading-tight font-black relative">
                Descubra sua economia tributária
            </h2>
            
            <p className="text-blue-100 mb-12 text-lg md:text-xl font-light max-w-2xl mx-auto">
                A Equiparação Hospitalar pode reduzir a base de cálculo dos seus impostos de 32% para 8%. 
                Descubra como clínicas médicas e profissionais da saúde estão economizando milhares de reais todos os meses de forma 100% legal.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 w-full">
                <Button 
                    type="button" 
                    onClick={() => onNavigate && onNavigate('equiparacao')}
                    variant="primary" 
                    className="w-full md:w-auto text-lg px-8 py-4 shadow-none hover:shadow-[0_0_30px_rgba(153,217,140,0.4)] flex items-center justify-center gap-2"
                >
                    Descobrir quanto posso economizar <ArrowRight size={20} />
                </Button>
                
                <p className="text-sm text-blue-300/80 mt-4">
                    Benefício exclusivo para Clínicas Médicas e Profissionais da Saúde
                </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default PricingPreview;