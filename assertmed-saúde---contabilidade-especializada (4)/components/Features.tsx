import React from 'react';
import { FEATURES } from '../constants';
import FadeIn from './FadeIn';

const Features: React.FC = () => {
  return (
    <section id="services" className="bg-white py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
              <h2 className="font-sans text-3xl md:text-5xl font-black text-daylight-blue mb-4">Soluções Financeiras Completas</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">Tudo o que você precisa para manter seu consultório ou clínica 100% regularizada e lucrativa.</p>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {FEATURES.map((feature, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="flex flex-col items-center group cursor-default p-8 rounded-[2rem] transition-all duration-500 hover:bg-daylight-light hover:shadow-xl hover:shadow-daylight-blue/5 hover:-translate-y-2 border border-transparent hover:border-daylight-green/20 h-full">
                <div className="w-16 h-16 mb-6 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-daylight-blue group-hover:scale-110 group-hover:bg-daylight-green group-hover:text-daylight-blue transition-all duration-300 shadow-sm group-hover:shadow-[0_0_20px_rgba(153,217,140,0.5)]">
                  <feature.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="font-sans text-xl font-bold mb-3 text-daylight-blue">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;