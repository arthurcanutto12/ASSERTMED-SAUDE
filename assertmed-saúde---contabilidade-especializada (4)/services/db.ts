
export interface EquiparacaoLead {
  name: string;
  email: string;
  phone: string;
  role: string;
  revenue: string;
  simulation: {
    tax32: number;
    tax8: number;
    savings: number;
  };
  source: 'site_page' | 'modal';
  createdAt: string;
}

export interface ServiceLeadData {
  service: string;
  name: string;
  whatsapp: string;
  email: string;
  profession: string;
  hasCNPJ: string;
  cityState: string;
  description: string;
}

const EQUIPARACAO_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwEzq7gWqhWegnhefLuIzGCCeA56S7qvUxg6ErH-SE0756nj6njndwg5Z2sIg2YFSyaqA/exec";
// URL atualizada para o novo Web App
const SERVICE_FORM_URL = "https://script.google.com/macros/s/AKfycbw3QuKuetnXyvdn0xvtDqXtw0HGM0wMCyJUuav1CkojJjvojdAEHwmyfhpiaiTN6R7w/exec";

/**
 * Envia os dados de Equiparação Hospitalar
 */
export const saveToDatabase = async (lead: EquiparacaoLead): Promise<boolean> => {
  try {
    const payload = {
      nome: lead.name,
      email: lead.email,
      whatsapp: lead.phone,
      atuacao: lead.role,
      faturamento: lead.revenue,
      economia: lead.simulation.savings,
      origem: lead.source,
      data: new Date().toLocaleString('pt-BR')
    };

    await fetch(EQUIPARACAO_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify(payload)
    });

    return true;
  } catch (error) {
    console.error("Erro ao enviar lead de equiparação:", error);
    return false;
  }
};

/**
 * Envia os dados do formulário de Serviços.
 * Chaves ajustadas para corresponder exatamente ao HTML de teste (ex: 'nome', 'servico', 'cnpj').
 */
export const submitServiceForm = async (data: ServiceLeadData): Promise<boolean> => {
  try {
    const params = new URLSearchParams();
    
    // Mapeamento corrigido para coincidir com o script (chaves minúsculas e simples)
    // Data/Hora não é enviado pois o script gera automaticamente
    params.append("servico", data.service);
    params.append("nome", data.name);
    params.append("whatsapp", data.whatsapp);
    params.append("email", data.email);
    params.append("profissao", data.profession);
    params.append("cnpj", data.hasCNPJ);
    params.append("cidade", data.cityState);
    params.append("necessidade", data.description || "");

    await fetch(SERVICE_FORM_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params
    });

    return true;
  } catch (error) {
    console.error("Erro ao enviar lead de serviço:", error);
    return false;
  }
};
