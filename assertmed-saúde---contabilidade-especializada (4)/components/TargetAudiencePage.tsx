import React from 'react';
import { 
  GraduationCap, 
  User, 
  Briefcase, 
  Building2, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck,
  HeartHandshake,
  TrendingUp,
  Microscope
} from 'lucide-react';
import Button from './Button';

interface TargetAudiencePageProps {
  onNavigateToCalculator: () => void;
  onNavigateToService: (slug: string) => void;
}

const TargetAudiencePage: React.FC<TargetAudiencePageProps> = ({ onNavigateToCalculator, onNavigateToService }) => {
  
  const handleWhatsappClick = (subject: string) => {
    if (subject === "Recém-formado") {
        window.open('https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20abrir%20meu%20CNPJ.%20Pode%20me%20explicar%20como%20funciona%20o%20processo%3F', '_blank');
        return;
    }
    if (subject === "Autônomo") {
        window.open('https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20tenho%20d%C3%BAvidas%20sobre%20Carn%C3%AA-Le%C3%A3o.%20Pode%20me%20ajudar%20com%20meus%20impostos%20como%20pessoa%20f%C3%ADsica%3F', '_blank');
        return;
    }
    if (subject === "PJ") {
        window.open('https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20estou%20pagando%20muitos%20impostos.%20Quero%20um%20planejamento%20tribut%C3%A1rio.%20Pode%20me%20orientar%3F', '_blank');
        return;
    }
    if (subject === "Clínica") {
        window.open('https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20preciso%20regularizar%20meu%20consult%C3%B3rio.%20Como%20voc%C3%AAs%20podem%20me%20ajudar%3F', '_blank');
        return;
    }
    
    window.open('https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista.', '_blank');
  };

  const PROFILES = [
    {
      id: "recem-formado",
      title: "Recém-Formado",
      subtitle: "Iniciando a Carreira",
      icon: GraduationCap,
      description: "Acabou de pegar o CRM e não sabe por onde começar? Orientamos seus primeiros passos nos plantões e residência.",
      painPoints: [
        "Devo atuar como PF ou abrir empresa?",
        "Como emitir notas fiscais de plantão?",
        "Qual o melhor regime tributário para começar?",
        "Burocracia zero para focar na medicina."
      ],
      cta: "Quero orientação inicial",
      whatsappSubject: "Recém-formado"
    },
    {
      id: "autonomo",
      title: "Médico Autônomo",
      subtitle: "Pessoa Física / Carnê-Leão",
      icon: User,
      description: "Atua em consultório próprio ou presta serviços como PF? Cuidado para não pagar mais imposto do que deveria.",
      painPoints: [
        "Redução da alíquota de 27,5% do IRPF.",
        "Organização do Livro Caixa Digital.",
        "Dedução correta de despesas.",
        "Análise para migração estratégica para PJ."
      ],
      cta: "Simular economia tributária",
      whatsappSubject: "Autônomo"
    },
    {
      id: "pj",
      title: "Médico PJ",
      subtitle: "Já possui CNPJ",
      icon: Briefcase,
      description: "Sua contabilidade atual entrega mais do que apenas guias de impostos? Otimizamos sua empresa para lucrar mais.",
      painPoints: [
        "Planejamento para pagar menos impostos.",
        "Distribuição de lucros isenta de IR.",
        "Prevenção de problemas com a Receita.",
        "Atendimento ágil que fala a sua língua."
      ],
      cta: "Otimizar meu CNPJ",
      whatsappSubject: "PJ"
    },
    {
      id: "clinica",
      title: "Clínicas e Consultórios",
      subtitle: "Estrutura Empresarial",
      icon: Building2,
      description: "Gestão completa para negócios de saúde com sócios, funcionários e vigilância sanitária.",
      painPoints: [
        "Gestão de folha de pagamento e pró-labore.",
        "Regularização CNES e Vigilância Sanitária.",
        "Equiparação Hospitalar (Redução de impostos).",
        "BPO Financeiro e gestão de notas."
      ],
      cta: "Regularizar minha clínica",
      whatsappSubject: "Clínica"
    }
  ];

  return (
    <div className="pt-20 animate-fade-up bg-gray-50 min-h-screen font-sans">
      
      {/* Header / Hero */}
      <section className="relative py-24 px-6 bg-daylight-blue overflow-hidden text-center text-white">
        {/* Abstract Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-daylight-green/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-blue-500/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-daylight-green/30 text-daylight-green text-xs font-bold uppercase tracking-wider mb-6 bg-white/5 backdrop-blur-sm">
            <Microscope size={14} />
            Especialistas em Saúde
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
            Cuidamos da contabilidade de<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-daylight-green to-[#2dc653]">quem cuida de vidas.</span>
          </h1>
          <p className="text-xl text-blue-100/90 max-w-2xl mx-auto font-light leading-relaxed">
            Da orientação ao recém-formado à gestão complexa de grandes clínicas. A AssertMed Saúde é o parceiro estratégico para cada etapa da sua jornada.
          </p>
        </div>
      </section>

      {/* Grid de Perfis */}
      <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROFILES.map((profile) => (
                <div key={profile.id} className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-xl shadow-blue-900/5 hover:shadow-2xl hover:shadow-daylight-green/10 transition-all duration-300 border border-gray-100 group flex flex-col">
                    
                    <div className="flex items-start justify-between mb-6">
                        <div className="w-16 h-16 bg-blue-50 text-daylight-blue rounded-2xl flex items-center justify-center group-hover:bg-daylight-blue group-hover:text-white transition-all duration-300">
                            <profile.icon size={32} />
                        </div>
                        <span className="bg-gray-50 text-gray-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                            {profile.subtitle}
                        </span>
                    </div>

                    <h3 className="text-3xl font-bold text-daylight-blue mb-4 group-hover:text-daylight-green transition-colors">
                        {profile.title}
                    </h3>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                        {profile.description}
                    </p>

                    <div className="bg-gray-50 rounded-2xl p-6 mb-8 flex-grow">
                        <h4 className="font-bold text-daylight-blue mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
                            <ShieldCheck size={16} className="text-daylight-green" />
                            Como resolvemos:
                        </h4>
                        <ul className="space-y-3">
                            {profile.painPoints.map((point, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-gray-600 text-sm">
                                    <CheckCircle2 size={16} className="text-daylight-green mt-0.5 shrink-0" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Button 
                        onClick={() => {
                          if (profile.id === 'autonomo') {
                            onNavigateToCalculator();
                          } else {
                            handleWhatsappClick(profile.whatsappSubject);
                          }
                        }}
                        variant="outline" 
                        className="w-full justify-between hover:bg-daylight-blue hover:text-white hover:border-daylight-blue group-hover:shadow-lg"
                    >
                        {profile.cta}
                        <ArrowRight size={18} />
                    </Button>

                </div>
            ))}
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-black text-daylight-blue mb-6">Por que a AssertMed?</h2>
                <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                    Somos uma contabilidade com atuação focada na área da saúde, entendendo de perto as necessidades de profissionais e empresas desse setor.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="text-center">
                    <div className="w-20 h-20 mx-auto bg-green-50 text-daylight-green rounded-full flex items-center justify-center mb-6">
                        <Microscope size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-daylight-blue mb-3">DNA Médico</h3>
                    <p className="text-gray-500 leading-relaxed">
                        Conhecemos a fundo as particularidades do plantão, glosas, repasses, DMED e legislação da ANVISA. Falamos a sua língua.
                    </p>
                </div>

                <div className="text-center">
                    <div className="w-20 h-20 mx-auto bg-blue-50 text-daylight-blue rounded-full flex items-center justify-center mb-6">
                        <HeartHandshake size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-daylight-blue mb-3">Atendimento Humanizado</h3>
                    <p className="text-gray-500 leading-relaxed">
                        Esqueça os "tiques" de suporte. Aqui você tem acesso direto a contadores especialistas que se preocupam com seu sucesso.
                    </p>
                </div>

                <div className="text-center">
                    <div className="w-20 h-20 mx-auto bg-green-50 text-daylight-green rounded-full flex items-center justify-center mb-6">
                        <TrendingUp size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-daylight-blue mb-3">Segurança Fiscal</h3>
                    <p className="text-gray-500 leading-relaxed">
                        Planejamento tributário estratégico para garantir que você pague o mínimo possível, dormindo tranquilo com a Receita Federal.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-6 bg-daylight-light/50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center bg-white rounded-[3rem] p-12 shadow-2xl shadow-daylight-blue/10 border border-white">
            <h2 className="text-3xl md:text-5xl font-black text-daylight-blue mb-6">Pronto para organizar sua vida financeira?</h2>
            <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
                Não importa o tamanho do seu sonho ou o momento da sua carreira. A AssertMed tem a solução ideal para você.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Button 
                    onClick={() => handleWhatsappClick("Geral")}
                    variant="primary" 
                    className="!px-10 !py-4 text-base shadow-xl shadow-daylight-green/30"
                >
                    Fale com um Especialista
                </Button>
                <Button 
                    onClick={() => onNavigateToService("abertura-cnpj")}
                    variant="outline" 
                    className="!px-10 !py-4 text-base"
                >
                    Abra seu CNPJ com Segurança
                </Button>
            </div>
        </div>
      </section>

    </div>
  );
};

export default TargetAudiencePage;