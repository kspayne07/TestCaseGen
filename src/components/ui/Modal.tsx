"use client";

import { ReactNode, useEffect, useRef } from "react";

import { X } from 'lucide-react'

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    headerText: string;
    children: ReactNode;
};

export default function Modal({ isOpen, onClose, headerText, children }: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            dialog.showModal();
        } else {
            dialog.close();
        }
    }, [isOpen]);
    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="modal-title"
            onClose={onClose}
            onClick={(e) => {
                if (e.target === dialogRef.current) onClose();
            }}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            className="m-auto w-full max-w-lg rounded-xl border border-stone-200 bg-white p-6 text-stone-900 shadow-xl backdrop:bg-black/50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
        >
            <div className="border-b border-stone-200 dark:border-stone-700 pb-4 flex items-center justify-between">
                <h2 id="modal-title" className="text-lg font-semibold">
                    {headerText}
                </h2>
                <button onClick={onClose} aria-label="Close modal">
                    <X />
                </button>
            </div>

            <div>
                {children}
            </div>
        </dialog>
    )
}
