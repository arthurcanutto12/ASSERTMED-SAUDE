import React from 'react';
import { Heart, Users, Target, Award, Quote } from 'lucide-react';
import Button from './Button';

// Imagem do Luiz Carlos atualizada
const CEO_IMAGE = "https://i.imgur.com/vzan0LR.jpeg";

const AboutPage: React.FC = () => {
  return (
    <div className="pt-20 animate-fade-up">
      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden bg-[#F8FAFC]">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-daylight-green/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-daylight-blue/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-daylight-blue/20 text-daylight-blue text-xs font-bold uppercase tracking-wider mb-6 bg-white shadow-sm">
            <Award size={14} className="text-daylight-green" />
            Nossa História
          </div>
          <h1 className="font-sans text-5xl md:text-7xl font-black mb-8 text-daylight-blue tracking-tight leading-[1.1]">
            Mais que Contabilidade,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-daylight-green to-[#2dc653]">Uma Aliança Pela Vida.</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-medium">
            Nascemos de um propósito nobre: permitir que quem salva vidas não precise se preocupar com burocracias. Esta é a gloriosa jornada da <span className="text-daylight-blue font-bold">AssertMED Saúde</span>.
          </p>
        </div>
      </section>

      {/* CEO / Founder Section */}
      <section className="py-20 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Image Side */}
            <div className="relative group">
                <div className="absolute -inset-4 bg-daylight-green/20 rounded-[3rem] rotate-2 transition-transform group-hover:rotate-0 duration-700"></div>
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] md:h-[600px]">
                    <img 
                        src={CEO_IMAGE} 
                        alt="Luiz Carlos de Almeida - CEO" 
                        className="w-full h-full object-cover filter brightness-105 contrast-105 scale-100 group-hover:scale-105 transition-transform duration-1000 object-top"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-daylight-blue/90 to-transparent p-8 pt-32">
                        <h3 className="text-white text-3xl font-bold font-sans">Luiz Carlos de Almeida</h3>
                        <p className="text-daylight-green font-medium tracking-wide uppercase text-sm mt-1">Fundador & CEO</p>
                    </div>
                </div>
            </div>

            {/* Content Side */}
            <div>
                <Quote size={48} className="text-daylight-green mb-6 opacity-60" />
                <h2 className="font-sans text-4xl md:text-5xl font-black text-daylight-blue mb-8 leading-tight">
                    "O médico cuida do paciente.<br/>Nós cuidamos do médico."
                </h2>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed text-justify">
                    <p>
                        A <strong>AssertMED Saúde</strong> não nasceu apenas de planilhas e cálculos. Ela nasceu da visão humanizada de <strong>Luiz Carlos de Almeida</strong>, um gestor que percebeu uma lacuna no mercado: a frieza com que a contabilidade tradicional tratava os profissionais da saúde.
                    </p>
                    <p>
                        Luiz entendeu que por trás de cada CNPJ médico, existe um ser humano que dedica horas exaustivas em plantões e consultórios. Sua ideia foi revolucionária: criar uma <strong>gestão humana, próxima e acolhedora</strong>.
                    </p>
                    <p>
                        Sob sua liderança, a AssertMED Saúde se tornou um santuário de segurança jurídica e prosperidade financeira. Não somos apenas contadores; somos guardiões do patrimônio daqueles que dedicam a vida a cuidar do próximo.
                    </p>
                </div>
                
                <div className="mt-10 flex gap-4">
                    <div className="flex flex-col">
                        <span className="text-4xl font-black text-daylight-green">+12 Anos</span>
                        <span className="text-sm text-gray-400 font-bold uppercase tracking-wider">De Excelência</span>
                    </div>
                    <div className="w-px h-12 bg-gray-200 mx-4"></div>
                    <div className="flex flex-col">
                        <span className="text-4xl font-black text-daylight-blue">100%</span>
                        <span className="text-sm text-gray-400 font-bold uppercase tracking-wider">Dedicação ao Cliente</span>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 px-6 bg-daylight-light/30">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-black text-daylight-blue mb-4">Nossos Pilares</h2>
                <p className="text-gray-500 max-w-2xl mx-auto">Os valores inegociáveis que guiam nossa atuação diária.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    {
                        icon: Heart,
                        title: "Gestão Humana",
                        desc: "Aqui você não é um número. Temos um time de sucesso do cliente focado em ouvir, entender e resolver suas dores com empatia."
                    },
                    {
                        icon: Target,
                        title: "Especialização Total",
                        desc: "Não atendemos comércio ou indústria. Respiramos a área da saúde 24 horas por dia, dominando cada detalhe da legislação médica."
                    },
                    {
                        icon: Users,
                        title: "Proximidade Real",
                        desc: "Tecnologia para agilizar, pessoas para se relacionar. O CEO Luiz Carlos faz questão de manter a cultura de portas abertas."
                    }
                ].map((item, i) => (
                    <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 group">
                        <div className="w-16 h-16 bg-daylight-light rounded-2xl flex items-center justify-center text-daylight-blue mb-6 group-hover:bg-daylight-green group-hover:text-white transition-colors">
                            <item.icon size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-daylight-blue mb-4">{item.title}</h3>
                        <p className="text-gray-500 leading-relaxed">
                            {item.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Image Strip */}
      <section className="w-full h-80 md:h-96 relative overflow-hidden">
        <img 
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80&w=2000" 
            alt="Equipe Médica e Contábil" 
            className="w-full h-full object-cover object-center fixed-bg"
        />
        <div className="absolute inset-0 bg-daylight-blue/60 flex items-center justify-center text-center px-4">
            <h2 className="text-white text-4xl md:text-6xl font-black font-serif italic max-w-4xl leading-tight">
                "Excelência é o hábito de fazer bem feito aquilo que ninguém está vendo."
            </h2>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-white text-center">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-daylight-blue mb-6">Faça parte desta história</h2>
            <p className="text-xl text-gray-500 mb-10">
                Traga sua clínica para a AssertMED Saúde e experimente o padrão Luiz Carlos de Almeida de gestão.
            </p>
            <Button variant="primary" className="!px-12 !py-4 shadow-xl shadow-daylight-green/30" onClick={() => window.open('https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista.', '_blank')}>
                Agendar Reunião com Especialista
            </Button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;