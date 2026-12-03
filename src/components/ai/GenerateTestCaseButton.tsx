"use client";

import { useState } from "react";

import type { Requirement } from "@/app/requirements/types/requirement";
import { Sparkles } from "lucide-react";

import GenerateTestCaseModal from "@/components/ai/GenerateTestCaseModal";

type GenerateTestCaseButtonProps = {
    requirements: Requirement[];
};

export default function GenerateTestCaseButton({ requirements }: GenerateTestCaseButtonProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    function handleAdd() {
        setIsModalOpen(true);
    }
        
    function handleClose() {
        setIsModalOpen(false);
    }

    async function handleGenerate(requirementId: string) {
        try {
            // call the API to generate the test case
        } catch {
            // setError("Failed to generate Test Case. Please try again.");
        }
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

            <GenerateTestCaseModal
                isOpen={isModalOpen}
                onClose={handleClose}
                requirements={requirements}
                onGenerate={handleGenerate}
            />
        </div>
    );
}
