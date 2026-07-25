import {
    HiCheck,
    HiOutlineChartBarSquare,
    HiOutlineGlobeEuropeAfrica,
    HiOutlineLightBulb,
    HiOutlineScale,
    HiOutlineUserGroup,
} from "react-icons/hi2";

import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { TeamSection } from "@/components/sections/TeamSection";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const values = [
    {
        title: "Integrity",
        description:
            "We communicate honestly, act responsibly and place professional accountability at the centre of every engagement.",
        icon: HiOutlineScale,
    },
    {
        title: "Excellence",
        description:
            "We apply disciplined thinking, relevant expertise and careful execution to produce high-quality advisory work.",
        icon: HiOutlineChartBarSquare,
    },
    {
        title: "Collaboration",
        description:
            "We work with clients and stakeholders to design solutions that reflect organisational realities and can be sustained internally.",
        icon: HiOutlineUserGroup,
    },
    {
        title: "Innovation",
        description:
            "We use practical ideas, technology, evidence and new approaches to help organisations improve how they operate.",
        icon: HiOutlineLightBulb,
    },
];

const approach = [
    "Understand the organisational context",
    "Diagnose the underlying challenge",
    "Design a practical response",
    "Support implementation and adoption",
    "Measure progress and learning",
    "Strengthen internal capability",
];

export default function AboutPage() {
    useDocumentTitle("About");

    return (
        <>
            <PageHeader
                eyebrow="About Aidest"
                title="Practical multidisciplinary consulting for stronger organisations and sustainable impact."
                description="Aidest helps institutions strengthen projects, procurement, digital systems, healthcare programmes and organisational performance through context-responsive advisory."
                breadcrumbs={[{ label: "About" }]}
            />

            <section className="section-padding bg-white">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20"
                >
                    <div className="lg:sticky lg:top-32">
                        <span className="eyebrow">Who we are</span>

                        <h2 className="font-display text-aidest-navy mt-5 max-w-xl text-4xl font-extrabold tracking-[-0.045em] text-balance sm:text-5xl">
                            Practical consulting grounded in context.
                        </h2>

                        <p className="text-aidest-muted mt-6 max-w-xl text-lg leading-8">
                            Aidest combines strategic thinking with practical implementation support
                            to help organisations move from complex challenges to stronger systems
                            and measurable results.
                        </p>

                        <div className="from-aidest-green via-aidest-blue to-aidest-teal mt-8 h-1 w-28 rounded-full bg-gradient-to-r" />
                    </div>

                    <div>
                        <div className="text-aidest-muted space-y-6 text-lg leading-9">
                            <p>
                                Aidest Consulting Group Limited is a founder-led, multidisciplinary
                                advisory firm serving public institutions, development
                                organisations, healthcare organisations and private enterprises.
                            </p>

                            <p>
                                The firm works across project and programme management, procurement
                                and supply-chain advisory, digital transformation, healthcare
                                systems and institutional strengthening.
                            </p>

                            <p>
                                Aidest’s purpose is to help organisations improve how they plan,
                                procure, implement, monitor, learn and grow. Its work is designed
                                not merely to produce recommendations, but to create practical
                                systems, tools and internal capabilities that remain valuable after
                                the consulting engagement.
                            </p>
                        </div>

                        <div className="mt-12 grid gap-5 sm:grid-cols-2">
                            {values.map((value) => {
                                const Icon = value.icon;

                                return (
                                    <article
                                        key={value.title}
                                        className="group border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-soft rounded-[2rem] border p-6 transition duration-300 hover:-translate-y-1"
                                    >
                                        <span className="text-aidest-blue ring-aidest-border group-hover:bg-aidest-navy group-hover:text-aidest-lime grid size-12 place-items-center rounded-2xl bg-white shadow-sm ring-1 transition">
                                            <Icon className="size-6" aria-hidden="true" />
                                        </span>

                                        <h3 className="font-display text-aidest-navy mt-5 text-xl font-extrabold">
                                            {value.title}
                                        </h3>

                                        <p className="text-aidest-muted mt-3 text-sm leading-7">
                                            {value.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-aidest-navy text-white">
                <Container size="wide">
                    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
                        <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-9">
                            <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                                Our vision
                            </p>

                            <h2 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                To be a trusted catalyst for sustainable growth and operational
                                excellence across Africa.
                            </h2>

                            <p className="mt-6 leading-8 text-white/65">
                                We envision stronger African organisations equipped with the
                                systems, capability, technology and professional support required to
                                deliver lasting value.
                            </p>
                        </article>

                        <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 sm:p-9">
                            <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                                Our mission
                            </p>

                            <h2 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                To deliver practical, innovative and evidence-informed solutions
                                that strengthen organisational performance.
                            </h2>

                            <p className="mt-6 leading-8 text-white/65">
                                We work collaboratively with clients to improve projects,
                                procurement systems, digital operations, healthcare programmes and
                                institutional capacity.
                            </p>
                        </article>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-aidest-surface">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
                >
                    <div>
                        <span className="eyebrow">How we work</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                            A structured path from understanding to sustainable improvement.
                        </h2>

                        <div className="text-aidest-muted mt-7 flex items-center gap-3 text-sm font-bold">
                            <HiOutlineGlobeEuropeAfrica
                                className="text-aidest-green size-5"
                                aria-hidden="true"
                            />
                            Context-aware delivery across African institutions
                        </div>
                    </div>

                    <ol className="grid gap-4 sm:grid-cols-2">
                        {approach.map((step, index) => (
                            <li
                                key={step}
                                className="border-aidest-border shadow-soft flex items-start gap-4 rounded-3xl border bg-white p-5"
                            >
                                <span className="bg-aidest-navy font-display text-aidest-lime grid size-10 shrink-0 place-items-center rounded-2xl text-sm font-extrabold">
                                    0{index + 1}
                                </span>

                                <div className="pt-2">
                                    <p className="text-aidest-navy font-bold">{step}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </Container>
            </section>

            <section className="border-aidest-border border-y bg-white">
                <Container size="wide" className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        "Public institutions",
                        "Development organisations",
                        "Healthcare organisations",
                        "Private enterprises",
                    ].map((organisation) => (
                        <div
                            key={organisation}
                            className="text-aidest-navy flex items-center gap-3 font-bold"
                        >
                            <span className="bg-aidest-surface-green text-aidest-green grid size-8 place-items-center rounded-full">
                                <HiCheck className="size-4" aria-hidden="true" />
                            </span>
                            {organisation}
                        </div>
                    ))}
                </Container>
            </section>

            <TeamSection compact />
        </>
    );
}
