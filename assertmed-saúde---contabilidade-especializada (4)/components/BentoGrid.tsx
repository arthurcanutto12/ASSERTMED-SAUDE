import React from 'react';
import { LIFE_EVENTS } from '../constants';
import Button from './Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import FadeIn from './FadeIn';

interface BentoGridProps {
  onNavigate: (page: 'solutions') => void;
}

const BentoGrid: React.FC<BentoGridProps> = ({ onNavigate }) => {
  return (
    <section id="target" className="relative py-32 px-6 overflow-hidden bg-daylight-light/30">
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-sans text-4xl md:text-5xl mb-6 text-daylight-blue font-black tracking-tight">
                Especialidades que Dominamos
              </h2>
              <p className="text-gray-600 text-lg">
                Deixe a burocracia com quem entende. Atendemos desde o recém-formado até grandes clínicas.
              </p>
            </div>
            <Button 
              variant="outline" 
              className="shrink-0 rounded-full !px-8 border-daylight-blue text-daylight-blue hover:bg-daylight-blue hover:text-white"
              onClick={() => onNavigate('solutions')}
            >
              Ver todas as soluções <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LIFE_EVENTS.map((event, index) => {
            const isLastRow = index >= 3;
            
            return (
              <FadeIn 
                key={index} 
                delay={index * 0.1}
                className={isLastRow ? 'md:col-span-1.5' : ''}
              >
                <div 
                  className={`group relative p-8 rounded-[2.5rem] flex flex-col justify-between overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/10 h-full ${isLastRow ? 'aspect-auto h-64 md:h-72' : 'aspect-square'} ${event.colorClass}`}
                >
                  {/* Background effect */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700"></div>
                  
                  <div className="relative z-10 w-14 h-14 mb-6 rounded-2xl bg-white/90 backdrop-blur flex items-center justify-center text-daylight-blue shadow-sm group-hover:rotate-6 transition-transform">
                    <event.icon size={28} strokeWidth={1.5} />
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className={`font-sans text-2xl font-bold mb-3 tracking-tight ${event.colorClass.includes('bg-daylight-blue') ? 'text-white' : 'text-daylight-blue'}`}>
                      {event.title}
                    </h3>
                    <p className={`text-sm leading-relaxed font-medium opacity-90 ${event.colorClass.includes('bg-daylight-blue') ? 'text-blue-100' : 'text-gray-600'}`}>
                      {event.description}
                    </p>
                  </div>

                  {/* Hover Reveal Icon */}
                  <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-daylight-blue shadow-md">
                          <CheckCircle2 size={18} />
                      </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;