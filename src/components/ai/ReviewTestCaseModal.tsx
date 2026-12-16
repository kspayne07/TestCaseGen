"use client";

import { useState, useEffect } from "react";

import Modal from "@/components/ui/Modal";

import type { GeneratedTestCase } from "@/lib/ai/schemas";

import { AlertTriangle } from "lucide-react";
import ReviewTestCaseForm from "./ReviewTestCaseForm";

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

    const [isConfirmingClose, setIsConfirmingClose] = useState(false);

    function handleCloseRequest() {
        setIsConfirmingClose(true);
    }

    function handleDiscard() {
        setIsConfirmingClose(false);
        onClose();
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleCloseRequest}
            headerText="Review Generated Test Case"
            size="xl"
        >
            {isConfirmingClose && (
                <div className="border border-stone-300 dark:border-stone-700 rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle size={18} className="text-amber-500" />
                        <h3 className="font-medium">Discard your changes?</h3>
                    </div>

                    <p className="text-sm text-muted mb-4">
                        Closing this window will discard your generated test case
                        and any edits you've made.
                    </p>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setIsConfirmingClose(false)}
                            className="button-secondary"
                        >
                            Keep Editing
                        </button>

                        <button
                            type="button"
                            onClick={handleDiscard}
                            className="button-danger"
                        >
                            Discard
                        </button>
                    </div>
                </div>
            )}

            {!isConfirmingClose && (
                <ReviewTestCaseForm
                    onClose={handleCloseRequest}
                    onSave={onSave}
                    generatedTestCase={generatedTestCase}
                    error={error}
                />
            )}
            
        </Modal>
    );
}