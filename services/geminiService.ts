
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzeXray = async (base64Image: string): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        {
          text: `You are a professional radiologist assistant. Analyze this chest X-ray image. 
          Provide the following in JSON format:
          1. anomaliesCount (number of potential anomalies detected)
          2. clinicalFindings (detailed clinical findings in English)
          3. urduReport (A summary report in Urdu for the patient)
          4. englishReport (A summary report in English for the patient)
          Be professional but clear that this is an AI tool and not a final medical diagnosis.`,
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          anomaliesCount: { type: Type.NUMBER },
          clinicalFindings: { type: Type.STRING },
          urduReport: { type: Type.STRING },
          englishReport: { type: Type.STRING },
        },
        required: ["anomaliesCount", "clinicalFindings", "urduReport", "englishReport"],
      },
    },
  });

  const resultStr = response.text;
  try {
    const data = JSON.parse(resultStr);
    return {
      ...data,
      imageUri: `data:image/jpeg;base64,${base64Image}`
    };
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not analyze the image. Please try again.");
  }
};
