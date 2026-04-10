import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  ArrowRightLeft, 
  Calculator, 
  PieChart, 
  BadgeCheck, 
  FileQuestion, 
  Stethoscope,
  CheckCircle2,
  Lock,
  MessageCircle,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import Button from './Button';
import { submitServiceForm } from '../services/db';

interface ServiceDetailPageProps {
  slug: string;
}

const SERVICES_DATA: Record<string, { title: string; description: string; icon: any; fullDescription: string }> = {
  'abertura-cnpj': {
    title: "Abrir meu CNPJ",
    description: "Processo completo de abertura de empresa, desde a viabilidade na prefeitura até o cadastro no CRM e emissão de notas.",
    fullDescription: "Abrir um CNPJ médico não precisa ser uma dor de cabeça. Cuidamos de toda a burocracia: viabilidade na prefeitura, registro no CRM/CRO, alvará da vigilância sanitária e enquadramento tributário correto para você pagar o menor imposto possível desde o primeiro dia.",
    icon: Building2,
  },
  'troca-contabilidade': {
    title: "Planejamento Tributário",
    description: "Análise estratégica para migrar de regime e pagar o menor imposto possível dentro da lei.",
    fullDescription: "Sente que paga impostos demais ou seu contador demora para responder? Realizamos a migração completa da sua contabilidade sem que você precise falar com o contador antigo. Auditamos os últimos 5 anos para encontrar créditos tributários esquecidos.",
    icon: ArrowRightLeft,
  },
  'regularizacao': {
    title: "Regularização Cadastral",
    description: "Resolvemos pendências na Receita Federal, CNES e Vigilância Sanitária para seu consultório.",
    fullDescription: "Muitos profissionais perdem dinheiro atuando como Pessoa Física sem saber. Fazemos um estudo comparativo detalhado (PF x PJ) e regularizamos pendências de Carnê-Leão ou declarações de imposto de renda atrasadas.",
    icon: ShieldCheck,
  },
  'carne-leao': {
    title: "Carnê-Leão e PF",
    description: "Gestão mensal do livro caixa para quem atua como Pessoa Física, garantindo as deduções corretas.",
    fullDescription: "Muitos profissionais perdem dinheiro atuando como Pessoa Física sem saber. Fazemos um estudo comparativo detalhado (PF x PJ) e regularizamos pendências de Carnê-Leão ou declarações de imposto de renda atrasadas.",
    icon: Calculator,
  },
  'bpo-financeiro': {
    title: "Gestão Contábil de Clínicas",
    description: "Contabilidade completa, folha de pagamento e BPO Financeiro para clínicas de todos os portes.",
    fullDescription: "Foque no paciente e deixe o financeiro conosco. Assumimos a emissão de notas fiscais, controle de contas a pagar e receber, conciliação bancária e gestão de glosas médicas. Você recebe relatórios semanais de lucratividade.",
    icon: PieChart,
  },
  'certificado-digital': {
    title: "Certificado Digital",
    description: "Emissão e renovação de certificados e-CPF e e-CNPJ para prescrições digitais e assinaturas de contratos.",
    fullDescription: "Essencial para prescrições digitais e assinatura de prontuários. Emitimos seu e-CPF ou e-CNPJ por videoconferência, com rapidez e suporte técnico para instalação em seus dispositivos.",
    icon: BadgeCheck,
  },
  'equiparacao-hospitalar': {
    title: "Equiparação Hospitalar",
    description: "Estudo e implementação da redução de carga tributária para clínicas que realizam procedimentos específicos.",
    fullDescription: "Reduza sua carga tributária de IRPJ/CSLL de 32% para cerca de 8%. Realizamos a análise técnica, adequação sanitária e defesa administrativa para que sua clínica obtenha esse benefício fiscal legalmente.",
    icon: Stethoscope,
  },
  'duvidas-gerais': {
    title: "Dúvidas Gerais",
    description: "Não encontrou o que procura? Fale com nosso time de atendimento para uma orientação personalizada.",
    fullDescription: "Tem uma situação específica ou precisa de uma consultoria personalizada? Nossa equipe de especialistas está pronta para ouvir sua demanda e desenhar a melhor solução contábil para o seu momento.",
    icon: FileQuestion,
  }
};

const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug }) => {
  const service = SERVICES_DATA[slug] || SERVICES_DATA['duvidas-gerais'];
  const Icon = service.icon;

  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    email: '',
    hasCNPJ: 'Não',
    profession: '',
    cityState: '',
    description: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Preenche o formulário com parâmetros da URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    
    setForm(prev => ({
      ...prev,
      name: params.get('nome') || prev.name,
      email: params.get('email') || prev.email,
      whatsapp: params.get('whatsapp') || params.get('telefone') || prev.whatsapp,
      cityState: params.get('cidade') || prev.cityState,
      profession: params.get('profissao') || prev.profession,
      hasCNPJ: params.get('cnpj') || prev.hasCNPJ,
    }));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const whatsappLinks: Record<string, string> = {
    'abertura-cnpj': "https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20abrir%20meu%20CNPJ.%20Pode%20me%20explicar%20como%20funciona%20o%20processo%3F",
    'carne-leao': "https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20tenho%20d%C3%BAvidas%20sobre%20Carn%C3%AA-Le%C3%A3o.%20Pode%20me%20ajudar%20com%20meus%20impostos%20como%20pessoa%20f%C3%ADsica%3F",
    'regularizacao': "https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20preciso%20regularizar%20meu%20consult%C3%B3rio.%20Como%20voc%C3%AAs%20podem%20me%20ajudar%3F",
    'bpo-financeiro': "https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20tenho%20interesse%20em%20contabilidade%20para%20minha%20cl%C3%ADnica.%20Pode%20me%20explicar%20como%20funciona%3F",
    'equiparacao-hospitalar': "https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20entender%20sobre%20equipara%C3%A7%C3%A3o%20hospitalar%20e%20redu%C3%A7%C3%A3o%20de%20impostos.%20Pode%20me%20explicar%3F",
    'troca-contabilidade': "https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20estou%20pagando%20muitos%20impostos.%20Quero%20um%20planejamento%20tribut%C3%A1rio.%20Pode%20me%20orientar%3F",
    'certificado-digital': "https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20tenho%20interesse%20em%20Certificado%20Digital.%20Pode%20me%20ajudar%3F",
    'duvidas-gerais': "https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista."
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const success = await submitServiceForm({
        service: service.title,
        name: form.name,
        whatsapp: form.whatsapp,
        email: form.email,
        profession: form.profession,
        cityState: form.cityState,
        hasCNPJ: form.hasCNPJ,
        description: form.description
    });

    setIsSubmitting(false);

    if (success) {
        setIsSuccess(true);
        const baseLink = whatsappLinks[slug] || whatsappLinks['duvidas-gerais'];
        window.open(baseLink, '_blank');
    } else {
        alert('Ocorreu um erro ao enviar o formulário. Por favor, tente novamente ou entre em contato diretamente pelo WhatsApp.');
    }
  };

  const handleWhatsappClick = () => {
    const baseLink = whatsappLinks[slug] || whatsappLinks['duvidas-gerais'];
    window.open(baseLink, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 animate-fade-up">
      
      {/* Header Compacto */}
      <div className="bg-daylight-blue py-12 px-6 text-center relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-daylight-green/10 rounded-full blur-[80px]"></div>
         <div className="relative z-10 max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-6 text-daylight-green border border-white/20">
                <Icon size={32} />
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-4">{service.title}</h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">{service.description}</p>
         </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Coluna Esquerda: Informações */}
        <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-daylight-blue mb-4 flex items-center gap-2">
                    <div className="w-2 h-8 bg-daylight-green rounded-full"></div>
                    Como podemos ajudar
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                    {service.fullDescription}
                </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <h4 className="font-bold text-daylight-blue mb-2 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-daylight-green" />
                    Atendimento Humanizado
                </h4>
                <p className="text-sm text-gray-600">
                    Nossa equipe não usa robôs. Você falará com um especialista que entende da área da saúde.
                </p>
            </div>
        </div>

        {/* Coluna Direita: Formulário Gate */}
        <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden relative">
            
            {/* Header do Formulário */}
            <div className="bg-gray-50 px-8 py-6 border-b border-gray-100">
                <h3 className="text-xl font-bold text-daylight-blue mb-1">Pré-atendimento</h3>
                <p className="text-sm text-gray-500">Preencha para liberar o contato com especialista.</p>
            </div>

            <div className="p-8">
                {!isSuccess ? (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Nome Completo *</label>
                            <input 
                                required
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                type="text" 
                                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-daylight-green focus:bg-white outline-none transition-all"
                                placeholder="Seu nome"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">WhatsApp *</label>
                                <input 
                                    required
                                    name="whatsapp"
                                    value={form.whatsapp}
                                    onChange={handleChange}
                                    type="tel" 
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-daylight-green focus:bg-white outline-none transition-all"
                                    placeholder="(00) 00000-0000"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">E-mail *</label>
                                <input 
                                    required
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    type="email" 
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-daylight-green focus:bg-white outline-none transition-all"
                                    placeholder="seu@email.com"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                             <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Profissão *</label>
                                <select 
                                    required
                                    name="profession"
                                    value={form.profession}
                                    onChange={handleChange}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-daylight-green focus:bg-white outline-none transition-all appearance-none"
                                >
                                    <option value="">Selecione...</option>
                                    <option value="Médico">Médico</option>
                                    <option value="Dentista">Dentista</option>
                                    <option value="Psicólogo">Psicólogo</option>
                                    <option value="Fisioterapeuta">Fisioterapeuta</option>
                                    <option value="Clínica">Dono de Clínica</option>
                                    <option value="Outro">Outro</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Possui CNPJ? *</label>
                                <select 
                                    required
                                    name="hasCNPJ"
                                    value={form.hasCNPJ}
                                    onChange={handleChange}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-daylight-green focus:bg-white outline-none transition-all appearance-none"
                                >
                                    <option value="Não">Não</option>
                                    <option value="Sim">Sim</option>
                                    <option value="Em Abertura">Em abertura</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Cidade / Estado *</label>
                            <input 
                                required
                                name="cityState"
                                value={form.cityState}
                                onChange={handleChange}
                                type="text" 
                                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-daylight-green focus:bg-white outline-none transition-all"
                                placeholder="Ex: São Paulo - SP"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Necessidade (Opcional)</label>
                            <textarea 
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows={3}
                                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:border-daylight-green focus:bg-white outline-none transition-all resize-none"
                                placeholder="Descreva brevemente o que precisa..."
                            />
                        </div>

                        <Button 
                            type="submit" 
                            variant="primary" 
                            className="w-full justify-center text-base py-4 shadow-lg shadow-daylight-green/20"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Enviando...' : 'Liberar Atendimento'}
                        </Button>
                        
                        <p className="text-[10px] text-gray-400 text-center flex items-center justify-center gap-1">
                            <Lock size={10} /> Seus dados estão seguros.
                        </p>

                    </form>
                ) : (
                    <div className="text-center py-12 px-6 animate-fade-up">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                            <CheckCircle2 size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-daylight-blue mb-2">Sucesso!</h3>
                        <p className="text-gray-500 mb-8">
                            Seus dados foram recebidos. O canal de atendimento prioritário foi liberado abaixo.
                        </p>

                        <button 
                            onClick={handleWhatsappClick}
                            className="w-full bg-[#25d366] text-white font-bold text-lg py-4 px-6 rounded-full shadow-xl shadow-green-200 hover:shadow-green-300 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                        >
                            <MessageCircle size={24} />
                            Falar com Especialista
                        </button>
                        
                        <p className="text-xs text-gray-400 mt-4">
                            Você será redirecionado para o WhatsApp da AssertMED.
                        </p>
                    </div>
                )}
            </div>
            
            {/* Overlay Bloqueio */}
            {!isSuccess && (
                <div className="absolute top-0 right-0 p-4 pointer-events-none">
                     <div className="bg-red-50 text-red-400 text-[10px] font-bold px-2 py-1 rounded border border-red-100 flex items-center gap-1">
                        <Lock size={10} /> Contato Bloqueado
                     </div>
                </div>
            )}
        </div>

      </div>
    </div>
  );
};

export default ServiceDetailPage;