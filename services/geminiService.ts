
import { GoogleGenAI, Type } from "@google/genai";
import { ProjectType, CreationMode, AcademicProject, UserPreferences, ContentPage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export class GeminiService {
  private static modelName = 'gemini-3-pro-preview';
  private static visualModel = 'gemini-2.5-flash-image';

  static async processTextInChunks(text: string, chunkSize: number = 4000): Promise<string[]> {
    const chunks: string[] = [];
    for (let i = 0; i < text.length; i += chunkSize) {
      chunks.push(text.slice(i, i + chunkSize));
    }
    return chunks;
  }

  static async analyzeAndGenerate(prefs: UserPreferences): Promise<AcademicProject> {
    const chunks = await this.processTextInChunks(prefs.inputText);
    
    // Preliminary analysis to get context
    const summaries = await Promise.all(chunks.map(async (chunk) => {
      const resp = await ai.models.generateContent({
        model: this.modelName,
        contents: `Analise este conteúdo acadêmico e forneça os pontos essenciais:\n\n${chunk}`,
      });
      return resp.text;
    }));

    const context = summaries.join("\n\n");

    const systemInstruction = `Você é um Especialista em Design Instrucional e Escrita Acadêmica Sênior.
    Sua tarefa é criar um documento do tipo ${prefs.type} com EXATAMENTE ${prefs.pageCount} páginas/slides de conteúdo (além de capa e referências).

    REGRAS POR TIPO:
    - EBOOK/DOCUMENTO: Estrutura formal, capítulos densos.
    - APRESENTAÇÃO: Tópicos curtos, focado em visual, 1 slide por item do array 'pages'.
    - STUDY_NOTEBOOK (Apostila): Cada página deve ter Teoria, Resumo, Questões de Fixação e Espaço para Anotações.

    DIRETRIZES:
    - Modo: ${prefs.mode === CreationMode.PRESERVE ? 'Preservar original (fidelidade total).' : 'Expandir (gerar novo conhecimento científico).'}
    - Formatação: Use Markdown simples no campo 'content'.
    - Imagens: Descreva prompts visuais científicos detalhados em 'visualAidPrompt'.
    - Referências: Inclua referências reais e formatadas ABNT/APA.`;

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        author: { type: Type.STRING },
        abstract: { type: Type.STRING },
        pages: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              pageNumber: { type: Type.NUMBER },
              title: { type: Type.STRING },
              content: { type: Type.STRING },
              isTheory: { type: Type.BOOLEAN },
              hasNotesArea: { type: Type.BOOLEAN },
              reviewQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              visualAidPrompt: { type: Type.STRING }
            }
          }
        },
        references: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
      required: ["title", "author", "abstract", "pages", "references"]
    };

    const response = await ai.models.generateContent({
      model: this.modelName,
      contents: `Contexto do usuário:\n${context}\n\nSolicitação: Gere ${prefs.pageCount} páginas de conteúdo acadêmico de alta qualidade.`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema as any
      }
    });

    const result = JSON.parse(response.text);
    return { 
      ...result, 
      type: prefs.type, 
      typography: prefs.typography, 
      palette: prefs.palette 
    };
  }

  static async generateVisual(prompt: string): Promise<string | null> {
    try {
      const response = await ai.models.generateContent({
        model: this.visualModel,
        contents: {
          parts: [{ text: `High-quality scientific/academic illustration, professional, white background, minimalist style: ${prompt}` }]
        },
        config: { imageConfig: { aspectRatio: "16:9" } }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
      }
      return null;
    } catch (e) {
      return null;
    }
  }
}
