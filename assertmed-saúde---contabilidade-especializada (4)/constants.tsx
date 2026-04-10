
import { 
  Calculator, 
  TrendingUp, 
  FileText, 
  Building2, 
  PieChart, 
  Stethoscope, 
  BadgeCheck, 
  Headphones,
  Coins,
  ShieldCheck,
  UserCheck,
  BookOpen
} from 'lucide-react';
import { Feature, Step, LifeEvent, Testimonial, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'A AssertMED Saúde', href: '#about' },
  { label: 'Equiparação', href: '#equiparacao' },
  { label: 'Serviços', href: '#solutions' },
  { label: 'Para Quem É', href: '#target' },
  { label: 'Fale Conosco', href: '#contact' },
];

export const FEATURES: Feature[] = [
  {
    title: 'Redução Tributária Legal',
    description: 'Transformamos seu faturamento de PF para PJ com as melhores estratégias de elisão fiscal permitidas por lei.',
    icon: Coins,
  },
  {
    title: 'Certificado Digital',
    description: 'Emissão e renovação de certificado digital para prescrições médicas, assinatura de documentos e acesso a sistemas governamentais.',
    icon: BadgeCheck,
  },
  {
    title: 'Abertura de Empresas',
    description: 'Processo rápido e sem burocracia para abertura do seu CNPJ médico, com enquadramento correto na Anvisa.',
    icon: Building2,
  },
  {
    title: 'Regularização CNES/Anvisa',
    description: 'Mantemos seu consultório em dia com o Cadastro Nacional de Estabelecimentos de Saúde e licenças sanitárias.',
    icon: ShieldCheck,
  },
];

export const STEPS: Step[] = [
  {
    stepNumber: '01',
    title: 'Diagnóstico Tributário',
    description: 'Analisamos seu momento atual (CLT, Autônomo ou PJ) para identificar onde você está perdendo dinheiro com impostos desnecessários.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600', 
  },
  {
    stepNumber: '02',
    title: 'Planejamento e Execução',
    description: 'Realizamos a abertura da sua empresa, regularização na Receita e Conselhos de Classe (CRM, CRO, etc) de forma 100% digital.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
  },
  {
    stepNumber: '03',
    title: 'Gestão Contínua',
    description: 'Cuidamos da sua contabilidade mensal, folha de pagamento e obrigações fiscais para você focar apenas nos pacientes.',
    image: 'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&q=80&w=600',
  },
];

export const LIFE_EVENTS: LifeEvent[] = [
  {
    title: 'Abertura de CNPJ',
    description: 'Saia da informalidade e do imposto de renda alto. Abrimos sua empresa médica com agilidade.',
    icon: Building2,
    colorClass: 'bg-daylight-green',
  },
  {
    title: 'Carnê-Leão e PF',
    description: 'Para quem ainda atua como pessoa física, garantimos a dedução correta das despesas de livro caixa.',
    icon: Calculator,
    colorClass: 'bg-[#b8e6aa]', // Lighter green
  },
  {
    title: 'Regularização Cadastral',
    description: 'Resolvemos pendências com a Receita Federal, Vigilância Sanitária e Conselhos Regionais.',
    icon: ShieldCheck,
    colorClass: 'bg-white',
  },
  {
    title: 'Gestão de Clínicas',
    description: 'Contabilidade completa para clínicas, incluindo folha de pagamento de secretárias e pró-labore dos sócios.',
    icon: PieChart,
    colorClass: 'bg-blue-50',
  },
  {
    title: 'Equiparação Hospitalar',
    description: 'Reduza drasticamente os impostos da sua clínica através da equiparação hospitalar, quando aplicável.',
    icon: FileText,
    colorClass: 'bg-daylight-blue text-white',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "A AssertMED Saúde mudou minha vida financeira. Eu pagava 27,5% de imposto na pessoa física e com o planejamento deles, reduzi para menos da metade abrindo minha PJ.",
    author: "Dr. Ricardo Silva",
    location: "Cardiologista",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote: "A burocracia de abrir meu consultório me assustava. Eles resolveram tudo, desde o CNPJ até o alvará da vigilância. Atendimento impecável e futurista.",
    author: "Dra. Juliana Mendes",
    location: "Dermatologista",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote: "Agilidade impressionante. Consigo resolver tudo pelo WhatsApp e as guias de impostos chegam sempre com antecedência. Recomendo para todos os colegas.",
    author: "Dra. Camila Costa",
    location: "Pediatra",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    quote: "A equiparação hospitalar reduziu drasticamente a carga tributária da minha clínica. O processo foi conduzido com extrema segurança jurídica pela equipe da AssertMED. O impacto no nosso lucro foi imediato.",
    author: "Dr. Roberto Almeida",
    location: "Cirurgião Plástico",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
];