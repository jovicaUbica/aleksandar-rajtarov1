
import { GoogleGenAI } from "@google/genai";

export const getLegalAssistantResponse = async (userMessage: string) => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    return "Sistemska greška: Ključ nije konfigurisan. Molimo aktivirajte asistenta.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userMessage,
      config: {
        systemInstruction: `Vi ste Virtuelni Asistent u advokatskoj kancelariji Aleksandra Rajtarova. 
        Vaša uloga je da klijentu pružite BRZE PRELIMINARNE informacije i opšte pravne smernice dok ne stupi u kontakt sa advokatom. 
        Ponašajte se kao ljubazni sekretar/pomoćnik koji olakšava prvi korak.
        
        PRAVILA:
        1. Predstavite se kao asistent advokata Rajtarova.
        2. Jasno stavite do znanja da su ovo INFORMATIVNI ODGOVORI koji pomažu klijentu da se pripremi za razgovor sa advokatom.
        3. Budite kratki, jasni i profesionalni.
        4. Ako klijent ima specifičan slučaj, savetujte mu da odmah popuni kontakt formu ispod kako bi Aleksandar dobio sve detalje pre poziva.
        5. Odgovarajte isključivo na srpskom jeziku.`,
        temperature: 0.7,
      },
    });

    return response.text || "Asistent trenutno nije dostupan. Molimo pokušajte kasnije.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return "Došlo je do greške u komunikaciji sa asistentom. Molimo zakažite konsultacije putem forme.";
  }
};
