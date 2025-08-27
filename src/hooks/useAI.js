import { useState, useCallback } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useAI() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generatePrototype = useCallback(async (ideaDescription) => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert AI agent that generates working code prototypes based on product ideas. Create functional, deployable code with clear structure and documentation.'
          },
          {
            role: 'user',
            content: `Generate a working prototype for this idea: ${ideaDescription}. 
            
            Please provide:
            1. A brief overview of the implementation approach
            2. Key features implemented
            3. File structure
            4. Main code files with complete implementation
            5. Installation and setup instructions
            
            Make it production-ready and well-documented.`
          }
        ],
        max_tokens: 4000,
        temperature: 0.7,
      });

      const generatedCode = response.choices[0]?.message?.content;
      if (!generatedCode) {
        throw new Error('No code generated');
      }

      return {
        code: generatedCode,
        timestamp: new Date().toISOString(),
        status: 'completed'
      };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return {
    generatePrototype,
    isGenerating,
    error
  };
}