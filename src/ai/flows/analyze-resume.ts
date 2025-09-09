'use server';

/**
 * @fileOverview Analyzes a resume and provides feedback on its strengths,
 * weaknesses, and areas for improvement.
 *
 * - analyzeResume - A function that handles the resume analysis process.
 * - AnalyzeResumeInput - The input type for the analyzeResume function.
 * - AnalyzeResumeOutput - The return type for the analyzeResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      'The resume as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected the expected format description
    ),
});
export type AnalyzeResumeInput = z.infer<typeof AnalyzeResumeInputSchema>;

const AnalyzeResumeOutputSchema = z.object({
  strengths: z.string().describe('Strengths of the resume.'),
  weaknesses: z.string().describe('Weaknesses of the resume.'),
  improvements: z.string().describe('Areas for improvement in the resume.'),
  overallFeedback: z.string().describe('Overall feedback on the resume.'),
  score: z
    .number()
    .describe(
      'An overall score for the resume on a scale of 0 to 100, where 100 is a perfect resume. This score should be based on the quality of the resume content, structure, and presentation.'
    ),
});
export type AnalyzeResumeOutput = z.infer<typeof AnalyzeResumeOutputSchema>;

export async function analyzeResume(input: AnalyzeResumeInput): Promise<AnalyzeResumeOutput> {
  return analyzeResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeResumePrompt',
  input: {schema: AnalyzeResumeInputSchema},
  output: {schema: AnalyzeResumeOutputSchema},
  prompt: `You are an expert resume analyst. Analyze the resume provided and provide feedback on its strengths, weaknesses, areas for improvement, and overall feedback. Provide an overall score for the resume on a scale of 0 to 100 based on its content, formatting, and clarity.

Resume:
{{media url=resumeDataUri}}`,
  config: {
    temperature: 0.0,
  },
});

const analyzeResumeFlow = ai.defineFlow(
  {
    name: 'analyzeResumeFlow',
    inputSchema: AnalyzeResumeInputSchema,
    outputSchema: AnalyzeResumeOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      return output!;
    } catch (e) {
      console.error('Error in analyzeResumeFlow:', e);
      throw e;
    }
  }
);
