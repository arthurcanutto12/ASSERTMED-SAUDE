import React from 'react';
import { TESTIMONIALS } from '../constants';
import Button from './Button';
import { Quote } from 'lucide-react';
import FadeIn from './FadeIn';

const Testimonials: React.FC = () => {
  return (
    <section className="bg-[#f0fdf4] py-32 px-6 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-daylight-green/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <FadeIn>
          <h2 className="font-sans text-4xl md:text-5xl text-center mb-20 text-daylight-blue font-black tracking-tight">
            O que dizem os Doutores
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-white/60 backdrop-blur-xl p-10 rounded-[2rem] border border-white hover:border-daylight-green/30 shadow-sm hover:shadow-lg transition-all duration-500 h-full">
                <Quote className="text-daylight-green mb-6 opacity-50" size={32} />
                <p className="font-serif text-xl leading-relaxed text-daylight-blue mb-8 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="p-1 bg-white rounded-full shadow-sm">
                      <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  <div>
                    <div className="font-bold text-daylight-blue">{t.author}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide font-medium">{t.location}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;