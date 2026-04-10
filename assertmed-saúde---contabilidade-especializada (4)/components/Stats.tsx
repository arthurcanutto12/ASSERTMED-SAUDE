import React from 'react';
import { TrendingUp } from 'lucide-react';
import { DoodleChart } from './Doodles';
import FadeIn from './FadeIn';

const Stats: React.FC = () => {
  return (
    <section className="bg-white py-24 px-6 border-b border-gray-100 relative overflow-hidden">
      
      {/* Background Doodle */}
      <div className="absolute top-10 left-10 w-64 h-64 text-daylight-blue opacity-5 -rotate-6 pointer-events-none hidden md:block">
        <DoodleChart />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10">
        
        <FadeIn direction="up">
          <div className="flex flex-col items-center">
            <div className="mb-8 p-4 bg-daylight-blue/5 rounded-full text-daylight-blue">
                <TrendingUp size={40} strokeWidth={1.5} />
            </div>

            <h2 className="font-sans text-4xl md:text-5xl mb-4 text-center text-daylight-blue font-black tracking-tight">Números que Impactam</h2>
            <p className="text-center text-gray-500 max-w-2xl mb-16">
              Nossa expertise já ajudou centenas de profissionais a prosperarem financeiramente.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {[
            { value: '+300', label: 'Médicos e Clínicas Atendidos em todo o Brasil' },
            { value: 'R$ 12mi', label: 'Economizados em impostos para nossos clientes anualmente' },
            { value: '6 dias', label: 'Tempo médio para abertura do seu CNPJ médico' }
          ].map((stat, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group bg-[#F8FAFC] p-12 rounded-[2.5rem] text-center flex flex-col items-center justify-center hover:bg-white hover:shadow-xl transition-all duration-500 border border-transparent hover:border-gray-100 relative overflow-hidden h-full">
                <span className="font-sans text-5xl md:text-6xl font-black mb-6 text-daylight-blue group-hover:scale-110 transition-transform duration-500 relative z-10">{stat.value}</span>
                <div className="h-1 w-12 bg-daylight-green mb-6 rounded-full opacity-50 relative z-10"></div>
                <p className="text-gray-500 leading-relaxed font-medium relative z-10">{stat.label}</p>
                
                {/* Subtle hover effect doodle */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 text-daylight-green opacity-0 group-hover:opacity-10 transition-opacity duration-500 rotate-12">
                  <DoodleChart />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Stats;