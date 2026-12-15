"use client";

import { useState, useEffect } from "react";

import Modal from "@/components/ui/Modal";
import GeneratedTestStepEditor from "@/components/ai/GeneratedTestStepEditor";

import type { GeneratedTestCase } from "@/lib/ai/schemas";

type EditableStep = GeneratedTestCase["steps"][number] & {
    id: string;
};

type ReviewTestCaseModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: GeneratedTestCase) => Promise<void>;
    generatedTestCase: GeneratedTestCase | null;
    error: string | null;
};

export default function ReviewTestCaseModal({ isOpen,  onClose, onSave, generatedTestCase, error }: ReviewTestCaseModalProps) {
    const [title, setTitle] = useState(generatedTestCase?.title || "");
    const [description, setDescription] = useState(generatedTestCase?.description || "");
    const [preconditions, setPreconditions] = useState(generatedTestCase?.preconditions || "");
    const [passCriteria, setPassCriteria] = useState(generatedTestCase?.passCriteria || "");

    /* State for the current steps, initialized with unique IDs for each step */
    const [currentSteps, setCurrentSteps] = useState<EditableStep[]>(() =>
        (generatedTestCase?.steps ?? []).map(step => ({
            ...step,
            id: crypto.randomUUID(),
        }))
    );

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isAddingStep, setIsAddingStep] = useState(false);

    /* Update state when generatedTestCase changes */
    useEffect(() => {
        if (!generatedTestCase) return;

        setTitle(generatedTestCase.title);
        setDescription(generatedTestCase.description);
        setPreconditions(generatedTestCase.preconditions);
        setPassCriteria(generatedTestCase.passCriteria);
    }, [generatedTestCase]);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setIsSubmitting(true);

        const updatedTestCase: GeneratedTestCase = {
            title,
            description,
            preconditions,
            passCriteria,
            steps: currentSteps.map(({ id, ...step }) => step),
        };
        
        await onSave(updatedTestCase);

        setIsSubmitting(false);
    }

    function handleUpdateStep(
        id: string,
        instruction: string,
        expectedResult: string
    ) {
        setCurrentSteps(currentSteps => {
            const updatedSteps = [...currentSteps];
            const stepIndex = updatedSteps.findIndex(step => step.id === id);
            if (stepIndex !== -1) {
                updatedSteps[stepIndex] = { ...updatedSteps[stepIndex], instruction, expectedResult };
            }
            return updatedSteps;
        });
    }

    function handleDeleteStep(id: string) {
        setCurrentSteps(currentSteps =>
            currentSteps.filter(step => step.id !== id)
        );
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            headerText="Review Generated Test Case"
            size="xl"
        >
            <form onSubmit={handleSubmit} className="flex flex-col mt-4 gap-4">

                {/* Title */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="title">Title</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="modal-text-area"
                    />
                </div>

                {/* Description */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        rows={3}
                        className="modal-text-area"
                    />
                </div>

                {/* Preconditions */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="preconditions">Preconditions</label>
                    <textarea
                        id="preconditions"
                        value={preconditions}
                        onChange={(e) => setPreconditions(e.target.value)}
                        required
                        rows={3}
                        className="modal-text-area"
                    />
                </div>

                {/* Pass Criteria */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="passCriteria">Pass Criteria</label>
                    <textarea
                        id="passCriteria"
                        value={passCriteria}
                        onChange={(e) => setPassCriteria(e.target.value)}
                        required
                        rows={3}
                        className="modal-text-area"
                    />
                </div>

                {/* Steps */}
                <div className="flex flex-col gap-4 rounded-section-border p-4">
                    <label>Steps</label>
                    {currentSteps.map((step, index) => (
                        <GeneratedTestStepEditor
                            key={step.id}
                            stepNumber={index + 1}
                            instruction={step.instruction}
                            expectedResult={step.expectedResult}
                            onUpdate={(instruction, expectedResult) =>
                                handleUpdateStep(step.id, instruction, expectedResult)
                            }
                            onDelete={() => handleDeleteStep(step.id)}
                        />
                    ))}
                </div>

                {/* Error Section */}
                {error && (
                    <p className="text-sm text-red-600">
                        {error}
                    </p>
                )}

                {/* Button Section */}
                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="button-secondary rounded-lg px-4 py-2"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="button-primary rounded-md px-4 py-2"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Submitting..." : "Submit Test Case"}
                    </button>
                </div>
             </form>
        </Modal>
    );
}