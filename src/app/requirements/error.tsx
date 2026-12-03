"use client";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div>
            <p>Something went wrong loading requirements.</p>

            <button onClick={() => reset()}>
                Try Again
            </button>
        </div>
    );
}
