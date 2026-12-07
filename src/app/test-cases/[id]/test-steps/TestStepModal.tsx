import Modal from "@/components/ui/Modal";
import type { TestStep } from "../../../test-steps/types/testStep";
import TestStepForm from "./TestStepForm";

export type TestStepFormData = {
    instruction: string;
    expectedResult: string | null;
};

type TestStepModalProps = {
    isOpen: boolean;
    mode: "Add" | "Edit";
    testStep: TestStep | null;
    onClose: () => void;
    onSave: (data: TestStepFormData) => Promise<void>;
};

export default function TestStepModal({ isOpen, mode, testStep, onClose, onSave }: TestStepModalProps) {

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            headerText={`${mode} Test Step`}
        >
            <div className="mt-4">
                <TestStepForm
                    testStep={testStep}
                    onClose={onClose}
                    onSave={onSave}
                />
            </div>
        </Modal>
    );
}
