import React from 'react';
import { STEPS } from '../constants';
import FadeIn from './FadeIn';

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="bg-white py-24 px-6 relative overflow-hidden">
      {/* Background decoration lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-daylight-green/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <FadeIn>
          <h2 className="font-sans text-4xl md:text-5xl text-center mb-4 text-daylight-blue font-black tracking-tight">
            Simplificamos sua Contabilidade
          </h2>
          <p className="text-center text-gray-500 max-w-2xl mx-auto mb-16 font-medium">
              Em apenas 3 passos, organizamos sua vida financeira para você ter tranquilidade.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((step, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="group bg-white p-6 rounded-[2rem] border border-gray-100 flex flex-col h-full hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 hover:-translate-y-2">
                <div className="w-full h-56 mb-8 overflow-hidden rounded-2xl bg-gray-50 relative">
                   <img src={step.image} alt={step.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 text-sm font-bold rounded-xl shadow-lg text-daylight-blue flex items-center gap-2">
                      <span className="w-2 h-2 bg-daylight-green rounded-full"></span>
                      Passo {step.stepNumber}
                   </div>
                </div>
                <h3 className="font-sans text-2xl font-bold mb-4 text-daylight-blue">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm flex-grow">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;