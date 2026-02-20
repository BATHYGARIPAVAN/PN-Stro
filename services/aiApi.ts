import { GoogleGenAI, Type } from "@google/genai";
import { Project } from "../types";

// Fix: Initialize GoogleGenAI according to strict guidelines using process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const findProjectsSchema = {
    type: Type.OBJECT,
    properties: {
        titles: {
            type: Type.ARRAY,
            description: "A list of project titles that are highly relevant to the user's query.",
            items: {
                type: Type.STRING
            }
        }
    },
    required: ["titles"]
};


export const aiApi = {
    /**
     * Uses Gemini to find relevant projects based on a natural language query.
     * @param query The user's search query (e.g., "make a website to sell things").
     * @param projects The full list of available projects to search through.
     * @returns A promise that resolves to an array of matching project titles.
     */
    findProjectsByQuery: async (query: string, projects: Project[]): Promise<string[]> => {
        // Fix: Removed the custom availability check as process.env.API_KEY is assumed valid
        
        const projectTitles = projects.map(p => p.title);

        const prompt = `
            You are an expert project recommender for a software project marketplace.
            Based on the user query "${query}", find the most relevant projects from the following list.
            Only return projects that are a strong match.

            For example:
            - If the query is "apps for a phone", you should match "Mobile Fitness Tracker App".
            - If the query is "make a website to sell things", you should match "E-commerce React Storefront".
            - If the query is "an app that uses artificial intelligence", you should match "AI-Powered Blog Writer".

            Here is the list of available project titles:
            ---
            ${projectTitles.join('\n')}
            ---

            Return your answer as a JSON object containing a single key "titles", which must be an array of the matching project titles.
            If no projects are a good match, return an empty array for the "titles" key.
        `;

        try {
            const response = await ai.models.generateContent({
                // Fix: Switched to gemini-3-flash-preview as recommended for text-based reasoning tasks
                model: 'gemini-3-flash-preview',
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: findProjectsSchema,
                },
            });
            
            // Fix: Use response.text property directly without parentheses
            const jsonText = response.text || "";
            const result = JSON.parse(jsonText.trim());
            
            return result.titles || [];

        } catch (error) {
            console.error("Error calling Gemini API:", error);
            throw new Error("Failed to get a response from the AI. Please try again.");
        }
    }
};