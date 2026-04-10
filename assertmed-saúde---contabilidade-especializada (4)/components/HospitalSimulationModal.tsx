import React, { useState, useEffect } from 'react';
import { X, Calculator, CheckCircle2, Loader2, ArrowRight, Lock } from 'lucide-react';
import Button from './Button';
import { saveToDatabase } from '../services/db';

interface HospitalSimulationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HospitalSimulationModal: React.FC<HospitalSimulationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [faturamento, setFaturamento] = useState('0,00');
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ sem: number; com: number; economia: number } | null>(null);
  
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  // Reset state when closing
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setFaturamento('0,00');
        setRole('');
        setFormData({ name: '', email: '', phone: '' });
        setProgress(0);
        setResult(null);
      }, 300);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNext = () => setStep(s => s + 1);

  const handleRoleSelect = (selectedRole: string) => {
    setRole(selectedRole);
    setStep(s => s + 1);
  };

  const formatCurrency = (value: string) => {
    let v = value.replace(/\D/g, '');
    if (v === '') v = '0';
    const numberValue = parseInt(v) / 100;
    return numberValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
  };

  const handleChangeFaturamento = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFaturamento(formatCurrency(e.target.value));
  };

  const calculateValues = () => {
    const fatNum = parseFloat(faturamento.replace(/\./g, '').replace(',', '.'));
    
    // Sem equiparação (Cálculo Estimado Base Presumido 32%)
    const baseSem = fatNum * 0.32;
    const impostosSem = (baseSem * 0.15) + (baseSem * 0.09); // IRPJ + CSLL simplificado conforme código original

    // Com equiparação
    const baseIRPJ = fatNum * 0.08;
    const baseCSLL = fatNum * 0.12;
    const irpjCom = baseIRPJ * 0.15;
    const csllCom = baseCSLL * 0.09;
    const impostosCom = irpjCom + csllCom;

    const economia = impostosSem - impostosCom;

    return { sem: impostosSem, com: impostosCom, economia };
  };

  const calculate = () => {
    if(!formData.name || !formData.phone) {
        alert("Por favor, preencha seus dados para ver o resultado.");
        return;
    }

    // 1. Calcula Resultado
    const calcResult = calculateValues();
    setResult(calcResult);

    // 2. Envia dados para o Google Script
    const leadData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: role,
      revenue: faturamento,
      simulation: {
        tax32: calcResult.sem,
        tax8: calcResult.com,
        savings: calcResult.economia
      },
      source: 'modal' as const,
      createdAt: new Date().toISOString()
    };
    saveToDatabase(leadData).catch(err => console.error(err));

    // 3. Inicia Animação
    setStep(5);
    let p = 0;
    const interval = setInterval(() => {
      p += 4; // Faster animation
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStep(6);
      }
    }, 50); 
  };

  const handleContactClick = () => {
    window.open('https://wa.me/5582996908596?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20entender%20sobre%20equipara%C3%A7%C3%A3o%20hospitalar%20e%20redu%C3%A7%C3%A3o%20de%20impostos.%20Pode%20me%20explicar%3F', '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-daylight-blue/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" onClick={onClose}></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300 border border-gray-100 flex flex-col max-h-[90vh]">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 z-10 hover:bg-gray-100 rounded-full transition-colors">
          <X size={24} />
        </button>

        <div className="p-8 md:p-10 overflow-y-auto no-scrollbar">
          
          {/* Step 1: Category Selection */}
          {step === 1 && (
            <div className="text-center animate-fade-up">
               <div className="w-16 h-16 bg-daylight-light rounded-full flex items-center justify-center mx-auto mb-6 text-daylight-blue ring-4 ring-blue-50">
                 <Calculator size={32} />
               </div>
               <h2 className="text-2xl md:text-3xl font-black font-sans text-daylight-blue mb-2 tracking-tight">Simulação Equiparação Hospitalar</h2>
               <p className="text-gray-500 mb-8 text-sm font-medium bg-blue-50 inline-block px-3 py-1 rounded-full">Resultado em até 2 minutos</p>
               
               <p className="text-gray-600 mb-8 leading-relaxed">
                 A equiparação hospitalar permite <strong className="text-daylight-blue">reduzir drasticamente</strong> a carga tributária de IRPJ e CSLL para atividades de saúde que atendem aos critérios legais.
               </p>
               
               <h3 className="font-bold text-daylight-blue mb-4 uppercase text-xs tracking-wider">Selecione sua atuação:</h3>
               <div className="grid grid-cols-2 gap-3">
                 {['Médico(a)', 'Clínica', 'Dentista', 'Outros'].map((label) => (
                   <button 
                    key={label}
                    onClick={() => handleRoleSelect(label)}
                    className="py-4 px-4 rounded-xl border border-gray-200 hover:border-daylight-green hover:bg-daylight-green/10 text-daylight-blue font-bold transition-all hover:scale-[1.02] active:scale-95"
                   >
                     {label}
                   </button>
                 ))}
               </div>
            </div>
          )}

          {/* Step 2: About Assert Med (Interstitial) */}
          {step === 2 && (
            <div className="text-center animate-fade-up">
              <div className="mb-8 flex justify-center">
                 <img 
                    src="https://i.ibb.co/k63GfZmv/ASSERT-MED-LOGO-OFICIAL-2.png" 
                    alt="AssertMED Saúde" 
                    className="h-20 w-auto object-contain"
                 />
              </div>
              
              <h2 className="text-2xl font-bold text-daylight-blue mb-6">Contabilidade Especializada</h2>
              <p className="text-gray-600 mb-10 leading-relaxed text-lg">
                Focamos em economia legal, segurança jurídica e crescimento sustentável para profissionais da saúde. Vamos analisar seu caso.
              </p>
              <Button onClick={handleNext} variant="primary" className="w-full justify-center shadow-xl shadow-daylight-green/20">
                Continuar
              </Button>
            </div>
          )}

          {/* Step 3: Faturamento Input */}
          {step === 3 && (
            <div className="text-center animate-fade-up">
              <h2 className="text-2xl font-bold text-daylight-blue mb-8">Qual seu faturamento médio mensal?</h2>
              
              <div className="relative mb-10 group">
                <span className="absolute left-8 top-1/2 -translate-y-1/2 text-gray-400 font-medium text-xl">R$</span>
                <input 
                  type="text" 
                  value={faturamento}
                  onChange={handleChangeFaturamento}
                  className="w-full pl-16 pr-4 py-6 text-4xl font-black text-daylight-blue border-b-2 border-gray-200 focus:border-daylight-green outline-none bg-transparent transition-colors text-center placeholder-gray-200"
                  placeholder="0,00"
                  autoFocus
                  inputMode="numeric"
                />
              </div>

              <Button onClick={handleNext} variant="primary" className="w-full justify-center text-lg py-4">
                Continuar
              </Button>
            </div>
          )}

          {/* Step 4: User Data */}
          {step === 4 && (
            <div className="text-center animate-fade-up">
              <h2 className="text-2xl font-bold text-daylight-blue mb-8">Para quem enviamos o relatório?</h2>
              
              <div className="space-y-4 mb-10">
                <input 
                  type="text" 
                  name="nome"
                  id="nome"
                  placeholder="Nome completo" 
                  className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:border-daylight-green outline-none focus:bg-white transition-all text-daylight-blue font-medium placeholder-gray-400"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
                <input 
                  type="email" 
                  name="email"
                  id="email"
                  placeholder="Seu melhor e-mail" 
                  className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:border-daylight-green outline-none focus:bg-white transition-all text-daylight-blue font-medium placeholder-gray-400"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
                <input 
                  type="tel" 
                  name="whatsapp"
                  id="whatsapp"
                  placeholder="WhatsApp / Telefone" 
                  className="w-full p-4 bg-gray-50 rounded-xl border border-transparent focus:border-daylight-green outline-none focus:bg-white transition-all text-daylight-blue font-medium placeholder-gray-400"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div className="mb-6 flex items-start gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg text-left">
                <Lock size={12} className="shrink-0 mt-0.5" />
                <p>Ao clicar abaixo, autorizo a AssertMED Saúde a entrar em contato comigo via WhatsApp ou e-mail para apresentar o estudo tributário.</p>
              </div>

              <Button onClick={calculate} variant="primary" className="w-full justify-center shadow-xl shadow-daylight-green/20">
                Ver Resultado da Economia
              </Button>
            </div>
          )}

          {/* Step 5: Loading */}
          {step === 5 && (
             <div className="text-center py-10 animate-fade-up">
                <h2 className="text-xl font-bold text-daylight-blue mb-2">Analisando tributação...</h2>
                <p className="text-gray-500 text-sm mb-12">Calculando IRPJ e CSLL com base na Lei 9.249/95</p>
                
                <div className="relative w-full h-6 bg-gray-100 rounded-full overflow-hidden mb-4 shadow-inner">
                  <div 
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-daylight-blue to-daylight-green transition-all duration-75 ease-out shadow-[0_0_15px_rgba(153,217,140,0.8)]"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="font-mono text-daylight-blue font-bold text-2xl mt-4">{progress}%</div>
             </div>
          )}

          {/* Step 6: Result */}
          {step === 6 && result && (
             <div className="text-center animate-fade-up">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 ring-8 ring-green-50 animate-pulse-slow">
                   <CheckCircle2 size={40} />
                </div>
                
                <h2 className="text-2xl font-black text-daylight-blue mb-6">Economia Encontrada!</h2>
                
                <div className="bg-daylight-light border border-blue-100 rounded-2xl p-6 mb-6 text-left space-y-4 shadow-sm">
                   <div className="flex justify-between text-sm text-gray-500">
                      <span>Faturamento Mensal:</span>
                      <span className="font-bold text-daylight-blue">R$ {faturamento}</span>
                   </div>
                   <div className="w-full h-px bg-gray-200"></div>
                   
                   <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-500 items-center">
                            <span>Sem Equiparação:</span>
                            <span className="font-medium text-red-500 bg-red-50 px-2 py-1 rounded">R$ {result.sem.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-500 items-center">
                            <span>Com Equiparação (8% e 12%):</span>
                            <span className="font-medium text-daylight-blue bg-blue-50 px-2 py-1 rounded">R$ {result.com.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                   </div>
                   
                   <div className="w-full h-px bg-gray-200"></div>
                   <div className="flex flex-col items-center justify-center pt-2 bg-white rounded-xl p-3 border border-dashed border-green-300">
                      <span className="text-daylight-blue font-bold text-sm uppercase tracking-wider mb-1">Economia Mensal Estimada</span>
                      <span className="text-3xl font-black text-green-600 tracking-tight">R$ {result.economia.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                   </div>
                </div>

                <p className="text-sm text-gray-600 mb-6 font-medium px-4">
                  Quer saber se sua empresa cumpre os requisitos da ANVISA para essa redução?
                </p>

                <button 
                  onClick={handleContactClick}
                  className="flex w-full items-center justify-center gap-2 bg-[#25d366] text-white py-4 px-6 rounded-full font-bold hover:bg-[#128c7e] transition-all shadow-lg shadow-green-200 hover:shadow-green-300 transform hover:-translate-y-1 mb-6"
                >
                  <span className="text-xl">👉</span> Falar com a AssertMED Saúde no WhatsApp
                </button>
                
                <p className="text-[10px] text-gray-400 leading-tight bg-gray-50 p-3 rounded-lg border border-gray-100">
                  ⚠️ <strong>Atenção:</strong> Esta é uma simulação estimada. A equiparação hospitalar não é automática e depende de análise técnica e documental, além do cumprimento de normas da ANVISA e Vigilância Sanitária.
                </p>
             </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default HospitalSimulationModal;