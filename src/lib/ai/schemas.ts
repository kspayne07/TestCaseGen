import { z } from "zod";

// Validates what Gemini returns
export const generatedTestCaseSchema = z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    preconditions: z.string().trim().min(1),
    passCriteria: z.string().trim().min(1),

    steps: z.array(
        z.object({
            instruction: z.string().trim().min(1),
            expectedResult: z.string().trim().min(1),
        })
    ).min(1),
});

export type GeneratedTestCase = z.infer<typeof generatedTestCaseSchema>;

// Validates what the front ends sends to the ai API endpoint
export const generateTestCaseRequestSchema = z.object({
    requirementId: z.number().int().positive(),
});

export type GenerateTestCaseRequest = z.infer<
    typeof generateTestCaseRequestSchema
>;