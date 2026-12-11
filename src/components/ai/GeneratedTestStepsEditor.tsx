"use client";

import { useState } from "react";
import { Pencil, Trash2, Check, X } from "lucide-react";

type GeneratedTestStepEditorProps = {
    stepNumber: number;
    instruction: string;
    expectedResult: string;
    onUpdate: (instruction: string, expectedResult: string) => void;
    onDelete: () => void;
};

export default function GeneratedTestStepEditor({
    stepNumber,
    instruction,
    expectedResult,
    onUpdate,
    onDelete,
}: GeneratedTestStepEditorProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editedInstruction, setEditedInstruction] = useState(instruction);
    const [editedExpectedResult, setEditedExpectedResult] = useState(expectedResult);

    function handleSave() {
        onUpdate(editedInstruction, editedExpectedResult);
        setIsEditing(false);
    }

    function handleCancel() {
        setEditedInstruction(instruction);
        setEditedExpectedResult(expectedResult);
        setIsEditing(false);
    }

    return (
        <div className="border rounded-section-border p-4">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium">Step {stepNumber}</h3>

                <div className="flex gap-2">
                    {isEditing ? (
                        <>
                            <button
                                type="button" 
                                onClick={handleSave}
                                className="shrink-0 p-1 border rounded-lg text-muted hover-text-complete"
                                aria-label={`Save changes to step ${stepNumber}`}>
                                <Check size={18} />
                            </button>
                            <button
                                type="button" 
                                onClick={handleCancel}
                                className="shrink-0 p-1 border rounded-lg text-muted hover-text-danger"
                                aria-label={`Cancel editing step ${stepNumber}`}>
                                <X size={18} />
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                type="button"
                                onClick={() => setIsEditing(true)}
                                className="shrink-0 p-1 border rounded-lg text-muted hover-text-primary"
                                aria-label={`Edit step ${stepNumber}`}
                            >
                                <Pencil size={18} />
                            </button>
                            <button
                                type="button"
                                onClick={onDelete}
                                className="shrink-0 p-1 border rounded-lg text-muted hover-text-danger"
                                aria-label={`Delete step ${stepNumber}`}
                            >
                                <Trash2 size={18} />
                            </button>
                        </>
                    )}
                </div>
            </div>

            {isEditing ? (
                <>  
                    {/* Editable view */}
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-2">
                            <label htmlFor={`instruction-${stepNumber}`}>Instruction</label>
                            <textarea
                                id={`instruction-${stepNumber}`}
                                value={editedInstruction}
                                onChange={(e) => setEditedInstruction(e.target.value)}
                                required
                                rows={2}
                                className="modal-text-area"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor={`expectedResult-${stepNumber}`}>Expected Result</label>
                            <textarea
                                id={`expectedResult-${stepNumber}`}
                                value={editedExpectedResult}
                                onChange={(e) => setEditedExpectedResult(e.target.value)}
                                required
                                rows={2}
                                className="modal-text-area"
                            />
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* Read-only view */}
                    <div className="flex flex-col gap-3">
                        <div>
                            <p className="text-sm font-medium mb-1">Instruction</p>
                            <p className="text-muted">{instruction}</p>
                        </div>

                        <div>
                            <p className="text-sm font-medium mb-1">Expected Result</p>
                            <p className="text-muted">{expectedResult}</p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
