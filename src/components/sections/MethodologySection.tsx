import {
    HiArrowRight,
    HiOutlineChartBarSquare,
    HiOutlineClipboardDocumentCheck,
    HiOutlineCog6Tooth,
    HiOutlineLightBulb,
    HiOutlineMagnifyingGlass,
    HiOutlineShieldCheck,
} from "react-icons/hi2";

import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";

const steps = [
    {
        title: "Discover",
        description:
            "Understand the organisation, assignment context, stakeholders, priorities, constraints, and intended outcomes.",
        icon: HiOutlineMagnifyingGlass,
    },
    {
        title: "Diagnose",
        description:
            "Examine the underlying systems, processes, risks, gaps, and factors affecting performance.",
        icon: HiOutlineClipboardDocumentCheck,
    },
    {
        title: "Design",
        description:
            "Develop a practical response, delivery framework, tools, responsibilities, and implementation roadmap.",
        icon: HiOutlineLightBulb,
    },
    {
        title: "Deliver",
        description:
            "Support implementation, coordination, stakeholder engagement, adoption, and disciplined execution.",
        icon: HiOutlineCog6Tooth,
    },
    {
        title: "Measure",
        description:
            "Track progress, review evidence, evaluate performance, and identify lessons for corrective action.",
        icon: HiOutlineChartBarSquare,
    },
    {
        title: "Strengthen",
        description:
            "Embed the systems, skills, routines, and internal capability required to sustain improvements.",
        icon: HiOutlineShieldCheck,
    },
];

export function MethodologySection() {
    return (
        <section className="section-padding bg-aidest-navy relative isolate overflow-hidden text-white">
            <div
                aria-hidden="true"
                className="bg-aidest-grid absolute inset-0 -z-20 opacity-[0.09]"
            />

            <div
                aria-hidden="true"
                className="bg-aidest-blue/20 absolute -top-32 -left-32 -z-10 size-[30rem] rounded-full blur-[120px]"
            />

            <div
                aria-hidden="true"
                className="bg-aidest-green/15 absolute -right-40 -bottom-40 -z-10 size-[34rem] rounded-full blur-[130px]"
            />

            <Container size="wide">
                <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-end lg:gap-16">
                    <SectionHeader
                        eyebrow="How we work"
                        title="A disciplined consulting process built around understanding and results."
                        description="Aidest combines contextual discovery, structured analysis, collaborative design, practical implementation, performance measurement, and institutional strengthening."
                        inverted
                    />

                    <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-7">
                        <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                            Our methodology
                        </p>

                        <p className="mt-4 text-lg leading-8 text-white/68">
                            The process is adapted to the scale, complexity, sector, and maturity of
                            each assignment. Not every engagement requires the same level of
                            intervention, but each begins with understanding before moving into
                            action.
                        </p>
                    </div>
                </div>

                <ol className="relative mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        const isLast = index === steps.length - 1;

                        return (
                            <li
                                key={step.title}
                                className="group relative rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.09] sm:p-7"
                            >
                                <div className="flex items-start justify-between gap-5">
                                    <span className="text-aidest-lime group-hover:bg-aidest-lime group-hover:text-aidest-navy grid size-13 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/10 transition duration-300">
                                        <Icon className="size-6" aria-hidden="true" />
                                    </span>

                                    <span className="font-display text-sm font-extrabold text-white/35">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="font-display mt-8 text-2xl font-extrabold tracking-[-0.025em] text-white">
                                    {step.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-white/62">
                                    {step.description}
                                </p>

                                {!isLast && (
                                    <span
                                        aria-hidden="true"
                                        className="bg-aidest-navy text-aidest-lime absolute top-1/2 -right-3 z-10 hidden size-7 -translate-y-1/2 place-items-center rounded-full border border-white/10 xl:grid"
                                    >
                                        <HiArrowRight className="size-3.5" />
                                    </span>
                                )}

                                <div className="mt-7 h-0.5 overflow-hidden rounded-full bg-white/10">
                                    <div
                                        className="from-aidest-green via-aidest-blue to-aidest-teal h-full rounded-full bg-gradient-to-r"
                                        style={{
                                            width: `${((index + 1) / steps.length) * 100}%`,
                                        }}
                                    />
                                </div>
                            </li>
                        );
                    })}
                </ol>

                <div className="mt-10 grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 sm:grid-cols-3 sm:p-8">
                    <MethodologyPrinciple
                        label="Context first"
                        description="We do not begin with a predetermined solution."
                    />

                    <MethodologyPrinciple
                        label="Collaboration throughout"
                        description="Clients and stakeholders remain part of the process."
                    />

                    <MethodologyPrinciple
                        label="Capability beyond delivery"
                        description="The objective is lasting organisational improvement."
                    />
                </div>
            </Container>
        </section>
    );
}

interface MethodologyPrincipleProps {
    label: string;
    description: string;
}

function MethodologyPrinciple({ label, description }: MethodologyPrincipleProps) {
    return (
        <article className="border-white/10 sm:border-r sm:pr-6 sm:last:border-r-0 sm:last:pr-0">
            <p className="font-display text-lg font-extrabold text-white">{label}</p>

            <p className="mt-2 text-sm leading-6 text-white/55">{description}</p>
        </article>
    );
}
