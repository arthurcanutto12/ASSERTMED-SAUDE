import React from 'react';

const LOGOS = [
  "Aetna", "Anthem", "Sierra Health", "Optum", "Medicare", "Cigna", "United Healthcare"
];

const Partners: React.FC = () => {
  return (
    <section className="py-10 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">Confiança dos melhores</p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          {LOGOS.map((logo, idx) => (
            <div key={idx} className="text-xl font-bold text-daylight-blue font-sans tracking-tight hover:text-daylight-green transition-colors cursor-default">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;