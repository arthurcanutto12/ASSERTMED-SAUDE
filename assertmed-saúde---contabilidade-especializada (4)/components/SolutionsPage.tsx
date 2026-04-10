import React from 'react';
import { 
  Building2, 
  Calculator, 
  ShieldCheck, 
  PieChart, 
  Stethoscope, 
  TrendingUp,
  ArrowRight,
  Briefcase
} from 'lucide-react';
import Button from './Button';
import { serviceLinks } from '../serviceLinks';

interface SolutionsPageProps {
  onNavigateToService: (slug: string) => void;
}

const SOLUTIONS = [
  {
    title: "Abertura de CNPJ",
    description: "Processo completo para médicos e clínicas. Saia da informalidade com segurança e rapidez.",
    icon: Building2,
    slug: serviceLinks.aberturaCNPJ
  },
  {
    title: "Carnê-Leão e PF",
    description: "Gestão mensal do livro caixa para quem atua como Pessoa Física, garantindo as deduções corretas.",
    icon: Calculator,
    slug: serviceLinks.carneLeao
  },
  {
    title: "Regularização Cadastral",
    description: "Resolvemos pendências na Receita Federal, CNES e Vigilância Sanitária para seu consultório.",
    icon: ShieldCheck,
    slug: serviceLinks.regularizacaoCadastral
  },
  {
    title: "Gestão Contábil de Clínicas",
    description: "Contabilidade completa, folha de pagamento e BPO Financeiro para clínicas de todos os portes.",
    icon: PieChart,
    slug: serviceLinks.gestaoContabil
  },
  {
    title: "Equiparação Hospitalar",
    description: "Redução drástica da carga tributária (IRPJ/CSLL) para clínicas que realizam procedimentos.",
    icon: Stethoscope,
    slug: serviceLinks.equiparacaoHospitalar
  },
  {
    title: "Planejamento Tributário",
    description: "Análise estratégica para migrar de regime e pagar o menor imposto possível dentro da lei.",
    icon: TrendingUp,
    slug: serviceLinks.planejamentoTributario
  }
];

const SolutionsPage: React.FC<SolutionsPageProps> = ({ onNavigateToService }) => {
  return (
    <div className="pt-20 animate-fade-up min-h-screen bg-gray-50">
      
      {/* Header Section */}
      <section className="relative py-24 px-6 bg-daylight-blue overflow-hidden text-center text-white">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-daylight-green/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-daylight-green/30 text-daylight-green text-xs font-bold uppercase tracking-wider mb-6 bg-white/5 backdrop-blur-sm">
            <Briefcase size={14} />
            Nossas Especialidades
          </div>
          <h1 className="font-sans text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
            Soluções Contábeis para<br/>Profissionais da Saúde
          </h1>
          <p className="text-xl text-blue-100/80 max-w-2xl mx-auto font-light leading-relaxed">
            Da abertura do CNPJ à redução tributária estratégica. Cuidamos da burocracia para você focar no paciente.
          </p>
        </div>
      </section>

      {/* Grid Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SOLUTIONS.map((solution, index) => (
            <div 
              key={index}
              className="group bg-white rounded-[2rem] p-8 shadow-lg hover:shadow-2xl hover:shadow-daylight-green/10 transition-all duration-300 border border-gray-100 hover:border-daylight-green/30 hover:-translate-y-2 flex flex-col"
            >
              <div className="w-16 h-16 rounded-2xl bg-daylight-light group-hover:bg-daylight-green text-daylight-blue group-hover:text-white flex items-center justify-center mb-6 transition-colors duration-300 shadow-sm">
                <solution.icon size={32} strokeWidth={1.5} />
              </div>

              <h3 className="font-sans text-2xl font-bold text-daylight-blue mb-3 group-hover:text-daylight-green transition-colors">
                {solution.title}
              </h3>
              
              <p className="text-gray-500 leading-relaxed mb-8 flex-grow">
                {solution.description}
              </p>

              <div className="mt-auto">
                <Button 
                  variant="outline" 
                  className="w-full justify-between group-hover:bg-daylight-blue group-hover:text-white group-hover:border-daylight-blue transition-all"
                  onClick={() => onNavigateToService(solution.slug)}
                >
                  Saiba mais
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-white py-16 px-6 text-center border-t border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-daylight-blue mb-6">Não encontrou o que procura?</h2>
          <p className="text-gray-500 mb-8 text-lg">
            Cada carreira médica é única. Agende uma conversa gratuita para desenharmos uma solução personalizada para o seu momento.
          </p>
          <Button variant="primary" onClick={() => window.open('https://wa.me/5582996908596?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20AssertMED%20Sa%C3%BAde%20e%20gostaria%20de%20falar%20com%20um%20especialista.', '_blank')} className="shadow-xl shadow-daylight-green/20">
            Falar com Consultor Especialista
          </Button>
        </div>
      </section>

    </div>
  );
};

export default SolutionsPage;