import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { z } from "zod";

import { generateTestCaseRequestSchema } from "@/lib/ai/schemas";
import { generatedTestCaseSchema } from "@/lib/ai/schemas";

const responseJSONSchema = z.toJSONSchema(generatedTestCaseSchema);

export async function POST(request: NextRequest) {
    try {

        // Read the incoming request body
        const body = await request.json();

        // Validate the request body
        const validation = generateTestCaseRequestSchema.safeParse(body);

        if (!validation.success) {
            return Response.json(
                { error: "Invalid request data." },
                { status: 400 }
            );
        }

        // Retrieve the requirement from the database
        const requirement = await prisma.requirement.findUnique({
            where: {
                id: validation.data.requirementId,
            },
        });

        // Check whether the requirement exists
        if (!requirement) {
            return Response.json(
                { error: "Requirement not found." },
                { status: 404 }
            );
        }

        // Initialize Gemini
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return Response.json(
                { error: "Gemini API key is missing." },
                { status: 500 }
            );
        }

        /* Create AI instance with retry options resilient to model unavailability */
        const ai = new GoogleGenAI({
            apiKey,
            httpOptions: {
                retryOptions: {
                    attempts: 4,
                    initialDelay: 1,
                    maxDelay: 8,
                    expBase: 2,
                    jitter: 1,
                    httpStatusCodes: [503],
                },
            },
        });

        // Construct the prompt
        const prompt = `
        You are an experienced software QA engineer.

        Generate exactly one detailed test case based on the following requirement.

        Requirement title: ${requirement.title}

        Requirement description: ${requirement.description}

        Instructions:
        - Generate a clear and descriptive test case.
        - Ensure the test case directly verifies the requirement.
        - Include relevant preconditions.
        - Define clear pass criteria.
        - Provide an ordered sequence of actionable test steps.
        - Every test step must include an instruction and an expected result.
        - Do not invent functionality that is not described in the requirement.
        - Return only the requested structured JSON.
        `;

        const startTime = Date.now();
        
        // Generate the test case using Gemini
        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseJsonSchema: responseJSONSchema,
                thinkingConfig: {
                    thinkingLevel: ThinkingLevel.LOW,
                },
            },
        });

        const endTime = Date.now();

        console.log(`Gemini generation took ${endTime - startTime}ms\n`);

        // Read Gemini's response
        const responseText = response.text;

        if (!responseText) {
            return Response.json(
                { error: "Gemini returned an empty response." },
                { status: 502 }
            );
        }

        // Parse the JSON response
        let generatedData;

        try {
            generatedData = JSON.parse(responseText);
        } catch {
            return Response.json(
                { error: "Gemini returned invalid JSON." },
                { status: 502 }
            );
        }

        // Validate the generated data against the schema
        const validationResult = generatedTestCaseSchema.safeParse(generatedData);

        if (!validationResult.success) {
            console.error("Gemini response validation failed:", validationResult.error);

            return Response.json(
                { error: "Gemini generated a test case with an invalid structure." },
                { status: 502 }
            );
        }

        return Response.json(validationResult.data, { status: 200 });

    } catch (error) {
        console.error("Test case generation error:", error);

        return Response.json(
            { error: "Something went wrong while generating the test case." },
            { status: 500 }
        );
    }
}

