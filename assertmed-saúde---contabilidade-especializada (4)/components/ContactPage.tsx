import React, { useState } from 'react';
import { 
  MessageCircle, 
  Mail, 
  Clock, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  Zap, 
  ArrowRight, 
  Sparkles
} from 'lucide-react';
import Button from './Button';

import { serviceLinks } from '../serviceLinks';

const ContactPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleWhatsappClick = () => {
    window.open('https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista.', '_blank');
  };

  const suggestions = [
    { label: "Quero abrir meu CNPJ", link: `?service=${serviceLinks.aberturaCNPJ}` },
    { label: "Preciso trocar de contador", link: `?service=${serviceLinks.gestaoContabil}` },
    { label: "Estou pagando muito imposto como PF", link: `?service=${serviceLinks.planejamentoTributario}` },
    { label: "Regularizar meu consultório", link: `?service=${serviceLinks.regularizacaoCadastral}` },
    { label: "Dúvidas sobre Carnê-Leão", link: `?service=${serviceLinks.carneLeao}` }
  ];

  const faqs = [
    {
      q: "O atendimento é realmente humano ou falarei com robôs?",
      a: "100% humano. Utilizamos tecnologia apenas para agilizar processos burocráticos, mas o atendimento e a estratégia são feitos por contadores especialistas dedicados à você."
    },
    {
      q: "Vocês atendem em todo o Brasil?",
      a: "Sim! Nossa contabilidade é digital. Atendemos médicos e clínicas de todos os estados brasileiros com a mesma eficiência e segurança jurídica."
    },
    {
      q: "Quanto tempo demora para abrir minha empresa?",
      a: "Em média, conseguimos liberar o CNPJ em 6 dias úteis, dependendo da junta comercial do seu estado. Cuidamos de tudo para você."
    },
    {
      q: "Já tenho contador, como faço a migração?",
      a: "É muito simples. Nós entramos em contato com seu contador antigo, solicitamos a documentação necessária e fazemos a transferência de responsabilidade técnica. Você não precisa se preocupar com climão ou burocracia."
    }
  ];

  return (
    <div className="pt-20 animate-fade-up bg-gray-50 min-h-screen font-sans">
      
      {/* Header da Página */}
      <section className="relative py-20 px-6 bg-daylight-blue overflow-hidden text-center pb-32">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-daylight-green/10 rounded-full blur-[80px]"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]"></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-daylight-green/30 text-daylight-green text-xs font-bold uppercase tracking-wider mb-6 bg-white/5 backdrop-blur-sm shadow-[0_0_15px_rgba(153,217,140,0.3)]">
            <MessageCircle size={14} />
            Central de Especialistas
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight">
            Fale com a <span className="text-transparent bg-clip-text bg-gradient-to-r from-daylight-green to-[#2dc653]">AssertMED</span>
          </h1>
          <p className="text-xl text-blue-100/80 max-w-2xl mx-auto font-light leading-relaxed">
            Elimine a burocracia da sua vida médica. Nosso time está online e pronto para resolver sua demanda agora.
          </p>
        </div>
      </section>

      {/* Seção Principal - Futurista */}
      <div className="max-w-6xl mx-auto px-6 -mt-24 relative z-20">
        
        {/* Cartão Central Futurista */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-white/50 relative overflow-hidden group">
            {/* Efeito de brilho de fundo */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-daylight-green/5 to-transparent pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Lado Esquerdo: CTA Principal */}
                <div className="text-center lg:text-left">
                    <h2 className="text-3xl font-black text-daylight-blue mb-4">Atendimento Prioritário</h2>
                    <p className="text-gray-500 mb-8 text-lg">
                        A forma mais rápida de falar conosco. Clique abaixo para iniciar uma conversa segura via WhatsApp.
                    </p>

                    {/* Botão Futurista */}
                    <button 
                        onClick={() => handleWhatsappClick()}
                        className="relative w-full md:w-auto group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#25d366] to-[#128c7e] rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-pulse-slow"></div>
                        <div className="relative bg-[#25d366] hover:bg-[#20bd5a] text-white px-8 py-6 rounded-2xl flex items-center justify-center gap-4 transition-all duration-300 transform group-hover:-translate-y-1 shadow-xl">
                            <MessageCircle size={32} className="animate-bounce" />
                            <div className="text-left">
                                <span className="block text-xs font-bold uppercase tracking-widest text-green-100">Online Agora</span>
                                <span className="block text-xl font-black tracking-tight">Iniciar Conversa no WhatsApp</span>
                            </div>
                            <ArrowRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300" />
                        </div>
                    </button>
                    
                    <p className="mt-4 text-xs text-gray-400 flex items-center justify-center lg:justify-start gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Tempo médio de resposta: <strong>5 minutos</strong>
                    </p>
                </div>

                {/* Lado Direito: Sugestões de Pauta */}
                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
                    <div className="flex items-center gap-2 mb-6">
                        <Sparkles size={20} className="text-daylight-blue" />
                        <h3 className="font-bold text-daylight-blue">Sobre o que deseja falar?</h3>
                    </div>
                    
                    <div className="space-y-3">
                        {suggestions.map((suggestion, index) => (
                            <a
                                key={index}
                                href={suggestion.link}
                                className="w-full text-left bg-white p-4 rounded-xl border border-gray-100 hover:border-daylight-green hover:shadow-md transition-all duration-300 group flex items-center justify-between"
                            >
                                <span className="text-gray-600 font-medium group-hover:text-daylight-blue">{suggestion.label}</span>
                                <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-daylight-green group-hover:text-white transition-all">
                                    <ArrowRight size={12} />
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

            </div>
        </div>

        {/* Grid de Informações Adicionais */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-blue-50 text-daylight-blue rounded-2xl flex items-center justify-center mb-4">
                    <Mail size={24} />
                </div>
                <h3 className="font-bold text-daylight-blue mb-1">E-mail</h3>
                <p className="text-gray-500 text-sm mb-4">Para envio de documentos</p>
                <a href="mailto:assertmedssaude@gmail.com" className="text-daylight-green font-bold hover:underline">assertmedssaude@gmail.com</a>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-blue-50 text-daylight-blue rounded-2xl flex items-center justify-center mb-4">
                    <Clock size={24} />
                </div>
                <h3 className="font-bold text-daylight-blue mb-1">Horário</h3>
                <p className="text-gray-500 text-sm mb-4">Atendimento Humanizado</p>
                <span className="text-gray-700 font-medium">Seg a Sex: 08h às 18h</span>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-blue-50 text-daylight-blue rounded-2xl flex items-center justify-center mb-4">
                    <MapPin size={24} />
                </div>
                <h3 className="font-bold text-daylight-blue mb-1">Abrangência</h3>
                <p className="text-gray-500 text-sm mb-4">Contabilidade Digital</p>
                <span className="text-gray-700 font-medium">Atendemos todo o Brasil 🇧🇷</span>
            </div>

        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
            <h2 className="text-2xl font-black text-daylight-blue text-center mb-10">Perguntas Frequentes</h2>
            
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div 
                        key={index}
                        className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-md"
                    >
                        <button
                            onClick={() => toggleFaq(index)}
                            className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                        >
                            <span className="font-bold text-daylight-blue text-lg">{faq.q}</span>
                            {openFaq === index ? (
                                <ChevronUp className="text-daylight-green" />
                            ) : (
                                <ChevronDown className="text-gray-400" />
                            )}
                        </button>
                        
                        <div 
                            className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                                openFaq === index ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'
                            }`}
                        >
                            <p className="text-gray-600 leading-relaxed">
                                {faq.a}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>

      {/* Footer CTA Space */}
      <div className="h-20"></div>

    </div>
  );
};

export default ContactPage;