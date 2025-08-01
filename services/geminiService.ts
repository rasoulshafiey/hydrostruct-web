
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisReportData } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema: any = {
  type: Type.OBJECT,
  properties: {
    isStructureValid: { type: Type.BOOLEAN, description: "Is the image of a hydraulic structure? (true/false)" },
    invalidReason: { type: Type.STRING, description: "If isStructureValid is false, explain why in simple Persian. Otherwise, null." },
    estimatedName: { type: Type.STRING, description: "A descriptive estimated name for the structure in Persian. e.g., 'سد خاکی روستای امید'" },
    structureType: { type: Type.STRING, description: "Type of the structure in Persian (سد, بند, سرریز, گابیون, دیواره ساحلی, etc.)." },
    dimensions: {
      type: Type.OBJECT,
      properties: {
        height: { type: Type.STRING, description: "Estimated height in meters as a Persian string (e.g., 'حدود ۱۲ متر')." },
        length: { type: Type.STRING, description: "Estimated length in meters as a Persian string (e.g., 'حدود ۶۰ متر')." },
        width: { type: Type.STRING, description: "Estimated width in meters as a Persian string (e.g., 'حدود ۸ متر در تاج')." },
        reference: { type: Type.STRING, description: "Reference object used for estimation in Persian (e.g., 'انسان در تصویر', 'خودروی نزدیک سازه')." }
      }
    },
    material: { type: Type.STRING, description: "Construction material in Persian (خاکی, سنگی, بتنی, فلزی, ترکیبی)." },
    purpose: { type: Type.STRING, description: "Primary purpose of the structure in Persian (کنترل سیلاب, ذخیره آب, حفاظت از خاک, انتقال آب, ...)." },
    condition: { type: Type.STRING, description: "Overall condition in Persian (سالم, در حال فرسایش, تخریب جزئی, تخریب کامل)." },
    damageAnalysis: {
      type: Type.OBJECT,
      properties: {
        isDamaged: { type: Type.BOOLEAN, description: "True if condition is not 'سالم'."},
        damageVolume: { type: Type.STRING, description: "If damaged, estimated volume of damage in cubic meters in Persian. Otherwise null." },
        probableCause: { type: Type.STRING, description: "If damaged, probable cause of failure in Persian (آبشستگی, فرسایش, طراحی نامناسب, ...). Otherwise null." }
      }
    },
    reconstructionSuggestion: { type: Type.STRING, description: "Detailed suggestions for reconstruction, repair, or redesign in Persian. Include economic and reinforcement aspects." },
    costAndTimeEstimate: {
      type: Type.OBJECT,
      properties: {
        cost: { type: Type.STRING, description: "Rough cost estimate for reconstruction/repair in Persian currency (e.g., 'بین ۱ تا ۲ میلیارد تومان')." },
        time: { type: Type.STRING, description: "Estimated time for reconstruction/repair in Persian (e.g., 'حدود ۳ ماه کاری')." }
      }
    },
    preliminaryPlan: { type: Type.STRING, description: "A high-level, preliminary work order or execution plan in Persian as a bulleted list." },
    locationAnalysis: { type: Type.STRING, description: "Analysis of the location's climate and topography based on visual cues in the image, in Persian." },
    remainingLifespan: { type: Type.STRING, description: "If the structure is in good condition, the estimated remaining useful life in Persian. Otherwise, state it needs repair." }
  },
  required: [
    "isStructureValid", "estimatedName", "structureType", "dimensions", "material", "purpose", "condition", "damageAnalysis", "reconstructionSuggestion", "costAndTimeEstimate", "preliminaryPlan", "locationAnalysis", "remainingLifespan"
  ]
};


export const analyzeStructure = async (base64Image: string): Promise<AnalysisReportData> => {
    const prompt = `You are a world-class hydraulic and structural engineer. Your task is to analyze the provided image of a hydraulic structure.
    Provide a comprehensive, detailed, and technical report strictly in Persian, following the provided JSON schema.
    - Analyze the image carefully.
    - If the image does not clearly show a hydraulic structure, set 'isStructureValid' to false and explain why in 'invalidReason'. Do not attempt to fill out the other fields.
    - For dimensions, use any reference objects in the image (like people, cars, trees) to make an educated guess and mention the reference object.
    - Your analysis must be practical and actionable, suitable for field engineers and project managers.
    - Provide all text content in Persian.
    `;
    
    const imagePart = {
        inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
        },
    };

    const textPart = { text: prompt };

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [textPart, imagePart] },
        config: {
            responseMimeType: 'application/json',
            responseSchema: schema,
        },
    });

    try {
        const jsonText = response.text;
        const parsedJson = JSON.parse(jsonText);
        return parsedJson as AnalysisReportData;
    } catch (e) {
        console.error("Failed to parse Gemini response:", e);
        console.error("Raw response text:", response.text);
        throw new Error("Could not parse the analysis data from the AI.");
    }
};
