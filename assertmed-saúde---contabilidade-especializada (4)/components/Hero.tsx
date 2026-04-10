import React from 'react';
import Button from './Button';
import { TrendingDown, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { DoodleArrow, DoodleSparkle } from './Doodles';
import FadeIn from './FadeIn';

const TopCarousel = () => (
  <div className="flex gap-6 overflow-hidden mb-8 opacity-90 pt-32 md:pt-40 mask-image-linear-gradient">
    {[
      // 1. Saúde: Ambiente de clínica moderna, tons azuis, clean
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=500",
      
      // 2. Contabilidade: Foco em gestão, laptop, mesa organizada
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=500",
      
      // 3. Saúde: Nova imagem (Médico utilizando tecnologia/iPad) - Profissional e clean
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=500",
      
      // 4. Contabilidade: Análise de gráficos e crescimento financeiro
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=500",
      
      // 5. Saúde: Tecnologia médica, tablet, estetoscópio
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=500",
      
      // 6. Contabilidade: Reunião de negócios, aperto de mão, parceria
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=500", 
    ].map((src, index) => (
      <div 
        key={index} 
        className={`relative group rounded-3xl overflow-hidden shadow-2xl flex-shrink-0 w-48 h-32 md:w-64 md:h-44 transform transition-all duration-700 hover:scale-105 ${index % 2 === 0 ? 'translate-y-4' : '-translate-y-4'}`}
      >
        <img 
          src={src} 
          alt={index % 2 === 0 ? "Ambiente Médico Especializado" : "Gestão Contábil Estratégica"} 
          className="w-full h-full object-cover filter brightness-100 group-hover:brightness-110 transition-all duration-500"
        />
        {/* Filtro sutil azulado para unificar a identidade visual */}
        <div className="absolute inset-0 bg-daylight-blue/10 group-hover:bg-transparent transition-colors mix-blend-multiply duration-500"></div>
      </div>
    ))}
  </div>
);

const SocialProofBadges = () => (
  <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mt-16 w-full max-w-4xl mx-auto">
    <FadeIn delay={0.3} direction="up" className="w-full md:w-auto">
      <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-2xl border border-gray-100 shadow-sm w-full md:w-auto">
        <div className="w-10 h-10 rounded-full bg-blue-50 text-daylight-blue flex items-center justify-center shrink-0">
          <Users size={18} strokeWidth={2} />
        </div>
        <span className="text-sm font-medium text-gray-700 leading-tight">+300 profissionais da saúde atendidos</span>
      </div>
    </FadeIn>

    <FadeIn delay={0.4} direction="up" className="w-full md:w-auto">
      <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-2xl border border-gray-100 shadow-sm w-full md:w-auto">
        <div className="w-10 h-10 rounded-full bg-green-50 text-daylight-green flex items-center justify-center shrink-0">
          <ShieldCheck size={18} strokeWidth={2} />
        </div>
        <span className="text-sm font-medium text-gray-700 leading-tight">Atendimento especializado na área da saúde</span>
      </div>
    </FadeIn>

    <FadeIn delay={0.5} direction="up" className="w-full md:w-auto">
      <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-2xl border border-gray-100 shadow-sm w-full md:w-auto">
        <div className="w-10 h-10 rounded-full bg-blue-50 text-daylight-blue flex items-center justify-center shrink-0">
          <TrendingDown size={18} strokeWidth={2} />
        </div>
        <span className="text-sm font-medium text-gray-700 leading-tight">Consultoria focada em redução de impostos</span>
      </div>
    </FadeIn>
  </div>
);

const Hero: React.FC = () => {

  return (
    <section id="about" className="relative w-full min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-start overflow-hidden text-center px-4">
      
      {/* Abstract Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-daylight-green/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute top-[10%] -right-[10%] w-[50vw] h-[50vw] bg-blue-300/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Doodles Decoration */}
      <div className="absolute top-1/4 left-[10%] w-24 h-24 opacity-20 text-daylight-blue pointer-events-none hidden md:block rotate-12">
        <DoodleSparkle />
      </div>
      <div className="absolute top-1/3 right-[10%] w-32 h-32 opacity-20 text-daylight-green pointer-events-none hidden md:block -rotate-12">
        <DoodleArrow />
      </div>

      <FadeIn direction="down" delay={0.1}>
        <TopCarousel />
      </FadeIn>

      <div className="max-w-5xl mx-auto z-10 flex flex-col items-center pb-20">
        
        <FadeIn delay={0.2}>
          <div className="flex flex-col items-center">
            {/* Pill original mantido para contexto, mas com margem ajustada */}
            <div className="mb-8 px-5 py-2 rounded-full bg-white/70 backdrop-blur-md border border-daylight-blue/10 text-daylight-blue text-xs md:text-sm font-bold tracking-widest uppercase inline-flex items-center gap-3 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-daylight-green animate-pulse"></span>
                Expertise Médica
            </div>
            
            <h1 className="font-sans text-4xl md:text-6xl lg:text-7xl font-black mb-8 tracking-tight text-daylight-blue leading-[1.1] max-w-4xl">
              Reduza seus impostos e organize sua vida financeira com uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-daylight-green to-[#2dc653]">contabilidade especializada em saúde.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mb-12 leading-relaxed font-medium">
              Estruturamos sua contabilidade para você pagar o justo, evitar problemas com a Receita Federal e ter controle total do seu financeiro.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center justify-center relative">
              <Button 
                variant="primary" 
                className="!px-10 !py-5 text-lg tracking-wide font-bold shadow-xl shadow-daylight-green/30 flex items-center gap-3 relative z-10 hover:-translate-y-1 transition-transform duration-300 group" 
                onClick={() => window.open('https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista.', '_blank')}
              >
                Falar com um especialista
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </Button>
              
              {/* Subtle doodle near CTA */}
              <div className="absolute -bottom-10 -right-12 w-16 h-16 text-daylight-blue opacity-30 rotate-45 hidden md:block">
                <DoodleSparkle />
              </div>
            </div>
          </div>
        </FadeIn>

        <SocialProofBadges />
      </div>

      {/* Decorative gradient fade at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;