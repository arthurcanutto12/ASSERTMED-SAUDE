import React, { useState, useEffect, useRef } from 'react';
import { Building2, CheckCircle2, Stethoscope, Calculator } from 'lucide-react';

// Tipos de dados simulados
type Professional = {
  name: string;
  gender: 'M' | 'F';
  role: string;
};

type ActionType = 'cnpj' | 'equiparacao';

// Lista de dados fake (Prova Social)
const DATA_SOURCE: Professional[] = [
  { name: "Mariana", gender: 'F', role: "Dentista" },
  { name: "Ricardo", gender: 'M', role: "Médico" },
  { name: "Fernanda", gender: 'F', role: "Psicóloga" },
  { name: "Carlos", gender: 'M', role: "Fisioterapeuta" },
  { name: "Juliana", gender: 'F', role: "Dermatologista" },
  { name: "André", gender: 'M', role: "Ortopedista" },
  { name: "Beatriz", gender: 'F', role: "Nutricionista" },
  { name: "Roberto", gender: 'M', role: "Cirurgião" },
  { name: "Camila", gender: 'F', role: "Clínica de Estética" },
  { name: "Paulo", gender: 'M', role: "Clínica Geral" },
  { name: "Larissa", gender: 'F', role: "Pediatra" },
  { name: "Gustavo", gender: 'M', role: "Cardiologista" },
];

const HealthSocialProof: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [data, setData] = useState<{
    name: string;
    gender: 'M' | 'F';
    role: string;
    days: number;
    action: ActionType;
  } | null>(null);

  // Ref para evitar repetição do último profissional mostrado
  const lastIndexRef = useRef<number>(-1);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const showNotification = () => {
      // 1. Selecionar profissional aleatório (sem repetir o anterior)
      let newIndex = -1;
      do {
        newIndex = Math.floor(Math.random() * DATA_SOURCE.length);
      } while (newIndex === lastIndexRef.current && DATA_SOURCE.length > 1);

      lastIndexRef.current = newIndex;
      const professional = DATA_SOURCE[newIndex];
      
      // 2. Gerar dias aleatórios (1 a 7)
      const randomDays = Math.floor(Math.random() * 7) + 1;
      
      // 3. Gerar ação aleatória
      const randomAction: ActionType = Math.random() > 0.5 ? 'cnpj' : 'equiparacao';

      setData({ ...professional, days: randomDays, action: randomAction });
      setIsVisible(true);

      // 4. Esconder após 5 segundos
      timeoutId = setTimeout(() => {
        setIsVisible(false);
        
        // 5. Agendar próxima aparição (entre 3s e 7s após sumir -> totalizando ciclo de 8-12s)
        const nextDelay = Math.floor(Math.random() * 4000) + 3000;
        timeoutId = setTimeout(showNotification, nextDelay);
      }, 5000);
    };

    // Primeira aparição após 2 segundos
    const initialDelay = setTimeout(showNotification, 2000);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(initialDelay);
    };
  }, []);

  if (!data) return null;

  return (
    <div 
      className={`fixed bottom-4 left-4 z-50 max-w-[90vw] md:max-w-sm w-full transition-all duration-700 transform ease-in-out ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
      }`}
    >
      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-4 flex items-center gap-4 relative overflow-hidden backdrop-blur-sm bg-opacity-95">
        
        {/* Indicador lateral */}
        <div className={`absolute left-0 top-0 bottom-0 w-1 ${data.action === 'equiparacao' ? 'bg-blue-500' : 'bg-daylight-green'}`}></div>

        {/* Ícone */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center relative ${data.action === 'equiparacao' ? 'bg-blue-50 text-blue-500' : 'bg-blue-50 text-daylight-blue'}`}>
          {data.action === 'equiparacao' ? (
            <Calculator size={20} />
          ) : data.role.toLowerCase().includes('clínica') ? (
            <Building2 size={20} />
          ) : (
            <Stethoscope size={20} />
          )}
          
          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-white ${data.action === 'equiparacao' ? 'bg-blue-500' : 'bg-daylight-green'}`}>
             <CheckCircle2 size={10} strokeWidth={4} />
          </div>
        </div>

        {/* Texto */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${
              data.action === 'equiparacao' 
                ? 'bg-blue-100 text-blue-700' 
                : 'bg-green-100 text-green-700'
            }`}>
              {data.action === 'equiparacao' ? 'Simulação' : 'Novo CNPJ'}
            </span>
            <span className="text-gray-400 text-xs">há {data.days} {data.days === 1 ? 'dia' : 'dias'}</span>
          </div>
          
          <p className="text-sm text-gray-800 font-medium leading-tight truncate">
             {data.role.toLowerCase().includes('clínica') ? (
                <span className="font-bold text-daylight-blue">{data.role} {data.name}</span>
             ) : (
                <>
                  <span className="text-xl mr-1">{data.gender === 'M' ? '👨‍⚕️' : '👩‍⚕️'}</span>
                  <span className="font-bold text-daylight-blue">Dr{data.gender === 'F' && 'a'}. {data.name}</span>
                  <span className="text-gray-400"> – </span>
                  <span className="text-gray-600 text-xs">{data.role}</span>
                </>
             )}
          </p>
          
          <p className="text-[10px] text-gray-400 mt-1">
            {data.action === 'equiparacao' 
              ? 'Fez uma simulação de Equiparação Hospitalar.' 
              : 'Abriu uma empresa médica com sucesso.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HealthSocialProof;