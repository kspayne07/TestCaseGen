import Link from "next/link";
import { Plus } from "lucide-react";

import RequirementsList from "./RequirementsList";
import GenerateTestCaseButton from "@/components/ai/GenerateTestCaseButton";
import { prisma } from "@/lib/prisma";

export default async function Page() {
    const requirements = await prisma.requirement.findMany()

    return(
        <div>
            <section>
                <div className="mb-6">
                    <h1 className="mb-4 text-4xl font-bold">
                        Requirements
                    </h1>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <p className="max-w-2xl text-lg text-muted">
                            Create, edit and manage all of your requirements.
                        </p>
                        <div className="flex items-center gap-3">
                            <GenerateTestCaseButton requirements={requirements} />
                            <Link
                                href="/requirements/create"
                                className="inline-flex items-center gap-2 button-primary rounded-md px-4 py-2"
                            >
                                <Plus size={18} />
                                New Requirement
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <RequirementsList 
                    requirements={requirements}
                />
            </section>
        </div>
    );
}
