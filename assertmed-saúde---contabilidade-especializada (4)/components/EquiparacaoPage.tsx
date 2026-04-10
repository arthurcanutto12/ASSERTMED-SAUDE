import React, { useState, useEffect } from 'react';
import Button from './Button';
import { Calculator, CheckCircle2, AlertCircle, TrendingDown, Building2, Stethoscope, FileCheck, ArrowRight, User, ChevronRight, Loader2, Lock } from 'lucide-react';
import { saveToDatabase } from '../services/db';

const EquiparacaoPage: React.FC = () => {
  // State for Wizard
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [faturamento, setFaturamento] = useState('0,00');
  const [lead, setLead] = useState({ name: '', email: '', phone: '' });
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ sem: number; com: number; economia: number } | null>(null);
  
  // State for Database Submission
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const formatCurrency = (value: string) => {
    let v = value.replace(/\D/g, '');
    if (v === '') v = '0';
    const numberValue = parseInt(v) / 100;
    return numberValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
  };

  const handleChangeFaturamento = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFaturamento(formatCurrency(e.target.value));
  };

  const isLeadValid = () => {
    return lead.name.length > 3 && lead.email.includes('@') && lead.phone.length > 8;
  };

  const calculateValues = () => {
    const fatNum = parseFloat(faturamento.replace(/\./g, '').replace(',', '.'));
    
    const baseSem = fatNum * 0.32;
    const impostosSem = (baseSem * 0.15) + (baseSem * 0.09);

    const baseIRPJ = fatNum * 0.08;
    const baseCSLL = fatNum * 0.12;
    const irpjCom = baseIRPJ * 0.15;
    const csllCom = baseCSLL * 0.09;
    const impostosCom = irpjCom + csllCom;

    const economia = impostosSem - impostosCom;

    return { sem: impostosSem, com: impostosCom, economia };
  };

  const startCalculation = async () => {
    if (!isLeadValid()) return;
    
    // 1. Calcular imediatamente
    const calcResult = calculateValues();
    setResult(calcResult);

    // 2. Enviar dados em segundo plano (Fire and Forget)
    const leadData = {
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      role: role,
      revenue: faturamento,
      simulation: {
        tax32: calcResult.sem,
        tax8: calcResult.com,
        savings: calcResult.economia
      },
      source: 'site_page' as const,
      createdAt: new Date().toISOString()
    };

    saveToDatabase(leadData).catch(err => console.error(err));
    setSubmissionStatus('success'); // Assumimos sucesso para fluxo de UI

    // 3. Iniciar Animação de Loading
    setStep(5); 
    let p = 0;
    const interval = setInterval(() => {
      p += 2; 
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStep(6);
      }
    }, 30);
  };

  const handleRoleSelect = (selectedRole: string) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleContactClick = () => {
    window.open('https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20entender%20sobre%20equipara%C3%A7%C3%A3o%20hospitalar%20e%20redu%C3%A7%C3%A3o%20de%20impostos.%20Pode%20me%20explicar%3F', '_blank');
  };

  return (
    <div className="pt-20 animate-fade-up bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-daylight-blue overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-daylight-green/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-daylight-green/50 text-daylight-green text-xs font-bold uppercase tracking-wider mb-6 bg-daylight-green/10">
                <TrendingDown size={14} />
                Benefício Fiscal
            </div>
            <h1 className="font-sans text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
                Equiparação Hospitalar
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                Entenda como clínicas médicas podem reduzir legalmente a base de cálculo do IRPJ e CSLL de <span className="text-daylight-green font-bold">32% para 8% e 12%</span> respectivamente.
            </p>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Column: Educational Content */}
            <div className="order-2 lg:order-1">
                <h2 className="text-3xl font-black text-daylight-blue mb-6">O que é a Equiparação?</h2>
                <div className="prose text-gray-600 text-lg space-y-4">
                    <p>
                        A <strong>Equiparação Hospitalar</strong> é um benefício fiscal previsto na Lei 9.249/95. Ela permite que clínicas que prestam serviços de natureza hospitalar tributem o Imposto de Renda (IRPJ) e a Contribuição Social (CSLL) com alíquotas reduzidas, equiparando-se a hospitais.
                    </p>
                    <p>
                        Na prática, uma clínica no Lucro Presumido normalmente paga impostos sobre uma base de <strong>32%</strong> do faturamento. Com a equiparação, essa base cai para <strong>8%</strong> no IRPJ e <strong>12%</strong> na CSLL.
                    </p>
                </div>

                <h3 className="text-xl font-bold text-daylight-blue mt-8 mb-4">Requisitos Obrigatórios (ANVISA)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        { icon: Building2, text: "Ser Sociedade Empresária (LTDA)" },
                        { icon: Stethoscope, text: "Serviços de natureza hospitalar" },
                        { icon: FileCheck, text: "Alvará da Vigilância Sanitária" },
                        { icon: CheckCircle2, text: "Cumprir normas da ANVISA" }
                    ].map((req, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                            <req.icon className="text-daylight-green shrink-0" size={24} />
                            <span className="text-sm font-bold text-daylight-blue">{req.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: Multi-step Simulator */}
            <div className="order-1 lg:order-2 relative">
                <div className="absolute inset-0 bg-daylight-green/20 rounded-[2.5rem] rotate-3 blur-xl"></div>
                <div className="relative bg-white border border-gray-200 shadow-2xl rounded-[2rem] p-8 md:p-10 min-h-[500px] flex flex-col justify-center transition-all duration-500">
                    
                    {/* Header of Card */}
                    {step < 6 && (
                        <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-6">
                            <div className="w-10 h-10 bg-daylight-light rounded-full flex items-center justify-center text-daylight-blue">
                                <Calculator size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-daylight-blue">Simulador de Economia</h3>
                                <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 overflow-hidden">
                                    <div 
                                        className="h-full bg-daylight-green transition-all duration-500" 
                                        style={{ width: `${(step / 5) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                            <span className="text-xs font-bold text-gray-400">Passo {Math.min(step, 5)}/5</span>
                        </div>
                    )}

                    {/* STEP 1: Role Selection */}
                    {step === 1 && (
                        <div className="animate-fade-up">
                            <h2 className="text-2xl font-bold text-daylight-blue mb-2">Para começar, qual seu perfil?</h2>
                            <p className="text-gray-500 mb-6">Selecione a opção que melhor descreve sua atuação hoje.</p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {['Médico(a)', 'Clínica', 'Dentista', 'Outros'].map((r) => (
                                    <button 
                                        key={r}
                                        onClick={() => handleRoleSelect(r)}
                                        className="p-4 rounded-xl border border-gray-200 hover:border-daylight-green hover:bg-daylight-green/10 text-left transition-all hover:scale-[1.02] active:scale-95 group"
                                    >
                                        <span className="font-bold text-daylight-blue block mb-1 group-hover:text-daylight-blue">{r}</span>
                                        <span className="text-xs text-gray-400">Selecionar &rarr;</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* STEP 2: Assert Med Intro */}
                    {step === 2 && (
                        <div className="text-center animate-fade-up">
                            <div className="mb-6 flex justify-center">
                                <img 
                                    src="https://i.ibb.co/k63GfZmv/ASSERT-MED-LOGO-OFICIAL-2.png" 
                                    alt="AssertMED Saúde" 
                                    className="h-16 w-auto object-contain"
                                />
                            </div>
                            <h2 className="text-xl font-bold text-daylight-blue mb-4">Bem-vindo à AssertMED Saúde</h2>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                Somos especialistas em contabilidade médica. Nossa missão é garantir que você pague o mínimo de imposto possível, dentro da legalidade. Vamos analisar o cenário para <strong>{role}</strong>.
                            </p>
                            <Button onClick={() => setStep(3)} variant="primary" className="w-full justify-center">
                                Continuar
                                <ArrowRight size={18} />
                            </Button>
                        </div>
                    )}

                    {/* STEP 3: Revenue Input */}
                    {step === 3 && (
                        <div className="animate-fade-up">
                            <h2 className="text-2xl font-bold text-daylight-blue mb-2">Qual seu faturamento médio?</h2>
                            <p className="text-gray-500 mb-8">Considere a média mensal dos últimos 12 meses.</p>
                            
                            <div className="relative mb-8">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg">R$</span>
                                <input 
                                    type="text" 
                                    value={faturamento}
                                    onChange={handleChangeFaturamento}
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl font-black text-3xl text-daylight-blue focus:border-daylight-green focus:ring-4 focus:ring-green-50 transition-all outline-none"
                                    placeholder="0,00"
                                    autoFocus
                                />
                            </div>

                            <Button onClick={() => setStep(4)} variant="primary" className="w-full justify-center">
                                Próximo Passo
                                <ChevronRight size={18} />
                            </Button>
                        </div>
                    )}

                    {/* STEP 4: Lead Generation */}
                    {step === 4 && (
                        <div className="animate-fade-up">
                            <div className="w-12 h-12 bg-blue-50 text-daylight-blue rounded-full flex items-center justify-center mb-4">
                                <User size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-daylight-blue mb-2">Quase lá!</h2>
                            <p className="text-gray-500 mb-6">Preencha seus dados para liberar o resultado detalhado do estudo.</p>

                            <div className="space-y-4 mb-8">
                                <input 
                                    type="text" 
                                    name="nome"
                                    id="nome"
                                    placeholder="Nome Completo" 
                                    className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:border-daylight-green outline-none focus:bg-white transition-all text-daylight-blue font-medium"
                                    value={lead.name}
                                    onChange={e => setLead({...lead, name: e.target.value})}
                                />
                                <input 
                                    type="tel" 
                                    name="whatsapp"
                                    id="whatsapp"
                                    placeholder="Seu WhatsApp" 
                                    className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:border-daylight-green outline-none focus:bg-white transition-all text-daylight-blue font-medium"
                                    value={lead.phone}
                                    onChange={e => setLead({...lead, phone: e.target.value})}
                                />
                                <input 
                                    type="email"
                                    name="email"
                                    id="email" 
                                    placeholder="Seu melhor E-mail" 
                                    className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:border-daylight-green outline-none focus:bg-white transition-all text-daylight-blue font-medium"
                                    value={lead.email}
                                    onChange={e => setLead({...lead, email: e.target.value})}
                                />
                            </div>

                            <div className="mb-6 flex items-start gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                                <Lock size={12} className="shrink-0 mt-0.5" />
                                <p>Ao clicar abaixo, autorizo a AssertMED Saúde a entrar em contato comigo via WhatsApp ou e-mail para apresentar o estudo tributário.</p>
                            </div>

                            <Button 
                                onClick={startCalculation} 
                                variant="primary" 
                                className={`w-full justify-center shadow-xl ${!isLeadValid() ? 'opacity-50 cursor-not-allowed' : 'shadow-daylight-green/20'}`}
                                disabled={!isLeadValid()}
                            >
                                Quero ver o resultado agora
                            </Button>
                        </div>
                    )}

                    {/* STEP 5: Loading */}
                    {step === 5 && (
                        <div className="text-center py-10 animate-fade-up flex flex-col items-center justify-center h-full">
                            <h2 className="text-xl font-bold text-daylight-blue mb-2">Analisando Tributação...</h2>
                            <p className="text-gray-500 text-sm mb-8">Aplicando regras da Lei 9.249/95 para {role}...</p>
                            
                            <div className="relative w-full max-w-xs h-4 bg-gray-100 rounded-full overflow-hidden mb-4 shadow-inner">
                                <div 
                                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-daylight-blue to-daylight-green transition-all duration-75 ease-out shadow-[0_0_15px_rgba(153,217,140,0.8)]"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                            <div className="font-mono text-daylight-blue font-bold text-2xl mt-2">{progress}%</div>
                        </div>
                    )}

                    {/* STEP 6: Result */}
                    {step === 6 && result && (
                        <div className="animate-fade-up">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                                    <CheckCircle2 size={20} />
                                </div>
                                <h2 className="text-xl font-black text-daylight-blue">Economia Encontrada!</h2>
                            </div>

                            <div className="p-5 bg-green-50 border border-green-100 rounded-2xl mb-6 text-center">
                                <span className="text-sm text-green-700 font-bold uppercase tracking-wider block mb-2">Economia Mensal Estimada</span>
                                <div className="text-4xl font-black text-daylight-green tracking-tight">
                                    R$ {result.economia.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </div>
                            </div>

                            <div className="space-y-3 text-sm mb-6">
                                <div className="flex justify-between items-center p-3 rounded-lg bg-red-50 text-red-800">
                                    <span>Imposto Padrão (32%)</span>
                                    <span className="font-bold">R$ {result.sem.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 rounded-lg bg-blue-50 text-blue-800">
                                    <span>Com Equiparação (8% e 12%)</span>
                                    <span className="font-bold">R$ {result.com.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-100">
                                <p className="text-center text-gray-500 text-sm mb-4">
                                    Gostaria de implementar essa economia no seu CNPJ?
                                </p>
                                <Button onClick={handleContactClick} variant="secondary" className="w-full justify-center">
                                    Falar com Especialista
                                    <ArrowRight size={16} />
                                </Button>
                            </div>
                            
                            <button 
                                onClick={() => { setStep(1); setResult(null); setFaturamento('0,00'); setLead({name:'',email:'',phone:''}); setSubmissionStatus('idle'); }} 
                                className="w-full text-center text-xs text-gray-400 font-bold mt-4 hover:text-daylight-blue"
                            >
                                Fazer nova simulação
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-gray-50 py-12 px-6 border-t border-gray-100">
          <div className="max-w-4xl mx-auto flex gap-4 text-gray-500 text-sm">
              <AlertCircle className="shrink-0 text-daylight-blue" />
              <p>
                  <strong>Atenção:</strong> A Equiparação Hospitalar não é automática. É necessário um estudo técnico para verificar se sua clínica cumpre todos os requisitos exigidos pela Receita Federal e ANVISA. A aplicação incorreta pode gerar multas. A AssertMED Saúde realiza todo o processo de adequação e defesa técnica.
              </p>
          </div>
      </section>
    </div>
  );
};

export default EquiparacaoPage;