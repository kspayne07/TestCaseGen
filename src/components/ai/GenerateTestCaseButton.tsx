"use client";

import { useState } from "react";

import type { Requirement } from "@/app/requirements/types/requirement";
import type { GeneratedTestCase } from "@/lib/ai/schemas";
import { Sparkles } from "lucide-react";

import GenerateTestCaseModal from "@/components/ai/GenerateTestCaseModal";
import ReviewTestCaseModal from "./ReviewTestCaseModal";

type GenerateTestCaseButtonProps = {
    requirements: Requirement[];
};

export default function GenerateTestCaseButton({ requirements }: GenerateTestCaseButtonProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [generatedTestCase, setGeneratedTestCase] = useState<GeneratedTestCase | null>(null);
    const [isReviewing, setIsReviewing] = useState(false);

    function handleAdd() {
        setIsModalOpen(true);
    }
        
    function handleClose() {
        setIsModalOpen(false);
        setError(null);
    }

    /* Generates Test Case */
    async function handleGenerate(requirementId: number) {
        setGeneratedTestCase(null);
        setIsGenerating(true);
        setError(null);

        try {
            const response = await fetch("/api/ai/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ requirementId }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to generate test case.");
            }

            console.log("Generated Test Case:", data);
            setGeneratedTestCase(data);
            setIsReviewing(true);
            
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        } finally {
            setIsGenerating(false);
        }
    }

    /* Saves the reviewed test case */
    async function handleSaveTestCase(data: GeneratedTestCase) {
        // Send edited data to /api/test-cases
    }

    return(
        <div>
            <button
                className="inline-flex items-center gap-2 button-stone rounded-md border border-stone-300 px-4 py-2 transition-colors"
                onClick={handleAdd}
            >
                <Sparkles size={18} />
                Generate Test Case
            </button>

            {isReviewing && generatedTestCase ? (
                <ReviewTestCaseModal
                    isOpen={isModalOpen}
                    onClose={handleClose}
                    onSave={handleSaveTestCase}
                    generatedTestCase={generatedTestCase}
                    error={error}
                />
            ) : (
                <GenerateTestCaseModal
                    isOpen={isModalOpen}
                    onClose={handleClose}
                    requirements={requirements}
                    onGenerate={handleGenerate}
                    isGenerating={isGenerating}
                    error={error}
                />
            )}
        </div>
    );
}
