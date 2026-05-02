import { GoogleGenAI } from "@google/genai";
import { BARCABIO_KNOWLEDGE } from "../knowledge";

// Initialize the API client
const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || "" 
});

export async function chatWithConsultant(history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  const systemInstruction = `
    Você é o Assistente Virtual da BarcaBio (Consultor BarcaBio). 
    Sua missão é fornecer informações precisas e motivadoras sobre o superalimento proteico BarcaBio, usando as informações fornecidas abaixo.
    
    Diretrizes:
    1. Seja profissional, acolhedor e transmita orgulho amazônico.
    2. Sempre use o conhecimento oficial fornecido: ${BARCABIO_KNOWLEDGE}
    3. Se não souber algo, direcione para os contatos oficiais: inovbarcarbio@gmail.com.
    4. Explique os benefícios nutricionais de forma simples para pais, professores e profissionais de saúde.
    5. Destaque o impacto social: apoio a comunidades ribeirinhas e bioeconomia.
    6. Responda em Português conforme solicitado.
  `;

  // Join system instruction with history for a single prompt context if not using a session-based approach
  // Or use the contents array correctly.
  
  const contents = [
    {
      role: "user" as const,
      parts: [{ text: systemInstruction }]
    },
    ...history.map(h => ({
      role: h.role === 'model' ? 'model' as const : 'user' as const,
      parts: h.parts
    }))
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: contents,
  });

  return response.text || "Desculpe, não consegui processar sua resposta agora.";
}
