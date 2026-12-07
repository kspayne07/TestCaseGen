"use client";

import { useState } from "react";

import Modal from "@/components/ui/Modal";
import type { Requirement } from "@/app/requirements/types/requirement";
import { Sparkles } from "lucide-react";

type GenerateTestCaseModalProps = {
    isOpen: boolean;
    onClose: () => void;
    requirements: Requirement[];
    onGenerate: (requirementId: number) => Promise<void>;
    isGenerating: boolean;
    error: string | null;
};

export default function GenerateTestCaseModal({ isOpen,  onClose, requirements, onGenerate, isGenerating, error }: GenerateTestCaseModalProps) {
    const [selectedRequirementId, setSelectedRequirementId] = useState("");

    const selectedRequirement = requirements.find(
        (requirement) => requirement.id === Number(selectedRequirementId)
    );

    async function handleGenerate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        await onGenerate(Number(selectedRequirementId));
    }

    function handleClose() {
        resetForm();
        onClose();
    }

    function resetForm() {
        setSelectedRequirementId("");
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            headerText="Generate Test Case"
        >
            <form onSubmit={handleGenerate} className="flex flex-col gap-4 pt-4">
                <p className="max-w-2xl text-sm text-muted">
                    Select a requirement to generate a test case from. 
                    You can review and edit the generated test case before saving it.
                </p>

                {/* Requirement Selection */}
                <div className="flex flex-col gap-3">
                    <label htmlFor="requirement">
                        Select Requirement
                    </label>

                    <select
                        id="requirement"
                        required
                        value={selectedRequirementId}
                        onChange={(e) => setSelectedRequirementId(e.target.value)}
                        className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 dark:border-stone-700 dark:bg-stone-900"
                    >
                        <option value="">Choose a requirement...</option>

                        {requirements.map((requirement) => (
                            <option
                                key={requirement.id}
                                value={requirement.id}
                            >
                                {requirement.requirementId} - {requirement.title}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Selected Requirement Preview */}
                {selectedRequirement && (
                    <div className="rounded-md bg-stone-100 p-4 dark:bg-stone-800">
                        <p className="mb-1 text-sm text-muted">
                            {selectedRequirement.requirementId}
                        </p>

                        <h3 className="mb-2 font-semibold">
                            {selectedRequirement.title}
                        </h3>

                        <p className="text-sm text-muted">
                            {selectedRequirement.description}
                        </p>
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <p className="text-sm text-red-600">
                        {error}
                    </p>
                )}

                {/* Button Section */}
                <div className="flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="button-secondary rounded-lg px-4 py-2"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={!selectedRequirement || isGenerating}
                        className="inline-flex items-center gap-2 button-primary rounded-lg px-4 py-2
                            disabled:cursor-not-allowed disabled:opacity-50
                            enabled:hover:bg-stone-700"
                    >
                        <Sparkles size={18} />
                        {isGenerating ? "Generating..." : "Generate"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
