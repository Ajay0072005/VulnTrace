import { GoogleGenAI } from "@google/genai";

// Initialize the client with the API key from the environment
// In a real scenario, ensure process.env.API_KEY is set
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'mock-key' });

/**
 * Simulates an AI scan for reachability analysis using Gemini 2.5 Flash for speed.
 * In a real app, this would take the code snippet and CVE details.
 */
export const analyzeReachability = async (cveId: string, codeSnippet: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("No API_KEY found, returning mock analysis.");
    return "MOCK_ANALYSIS: High probability of execution path reaching vulnerable sink.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Analyze the following Java code snippet for CVE reachability regarding ${cveId}.
      Code:
      ${codeSnippet}
      
      Determine if the vulnerable method is reachable from public entry points.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.2, // Low temperature for analytical precision
      }
    });

    return response.text || "Analysis failed to generate text.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};