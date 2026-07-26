import {
    HiCheck,
    HiOutlineAcademicCap,
    HiOutlineChartBarSquare,
    HiOutlineCircleStack,
    HiOutlineGlobeEuropeAfrica,
    HiOutlineHeart,
    HiOutlineLightBulb,
    HiOutlineScale,
    HiOutlineSparkles,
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
            "We uphold the highest standards of ethics, transparency, accountability, and professionalism in every engagement.",
        icon: HiOutlineScale,
    },
    {
        title: "Excellence",
        description:
            "We apply disciplined thinking, relevant expertise, and careful execution to deliver results that exceed expectations.",
        icon: HiOutlineChartBarSquare,
    },
    {
        title: "Innovation",
        description:
            "We embrace forward-thinking ideas, technology, evidence, and practical approaches that help organisations perform better.",
        icon: HiOutlineLightBulb,
    },
    {
        title: "Client-Centricity",
        description:
            "We place each client’s priorities, operating realities, goals, and long-term success at the centre of our work.",
        icon: HiOutlineHeart,
    },
    {
        title: "Collaboration",
        description:
            "We value teamwork, shared expertise, open communication, and active participation by clients and stakeholders.",
        icon: HiOutlineUserGroup,
    },
    {
        title: "Sustainability",
        description:
            "We promote responsible practices and solutions that create lasting value for organisations, communities, and future generations.",
        icon: HiOutlineGlobeEuropeAfrica,
    },
    {
        title: "Capacity Building",
        description:
            "We empower organisations and professionals through practical knowledge, stronger systems, and transferable capability.",
        icon: HiOutlineAcademicCap,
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

const reasonsToChooseUs = [
    {
        title: "Proven delivery across sectors",
        description:
            "We bring practical experience supporting organisations across public institutions, development programmes, healthcare, procurement, technology, and private enterprise.",
        icon: HiOutlineChartBarSquare,
    },
    {
        title: "East African context",
        description:
            "We understand the institutional, regulatory, operational, cultural, and market realities that shape organisational performance across East Africa.",
        icon: HiOutlineGlobeEuropeAfrica,
    },
    {
        title: "Holistic, data-driven thinking",
        description:
            "We examine the wider system, use evidence to clarify priorities, and tailor recommendations to the client’s objectives and operating environment.",
        icon: HiOutlineCircleStack,
    },
    {
        title: "Committed professional expertise",
        description:
            "We organise passionate, accountable, and multidisciplinary expertise around each assignment and remain focused on the client’s success.",
        icon: HiOutlineSparkles,
    },
];

const sectors = [
    "Public institutions",
    "Development organisations",
    "Healthcare organisations",
    "Private enterprises",
];

export default function AboutPage() {
    useDocumentTitle("About");

    return (
        <>
            <PageHeader
                eyebrow="About Aidest"
                title="Practical multidisciplinary consulting for stronger organisations and sustainable impact."
                description="Aidest helps institutions strengthen projects, supply chains, digital systems, healthcare programmes, and organisational performance through context-responsive advisory."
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
                            to help organisations move from complex challenges to stronger systems,
                            measurable performance, and sustainable results.
                        </p>

                        <div className="from-aidest-green via-aidest-blue to-aidest-teal mt-8 h-1 w-28 rounded-full bg-gradient-to-r" />
                    </div>

                    <div>
                        <div className="text-aidest-muted space-y-6 text-lg leading-9">
                            <p>
                                Aidest Consulting Group Limited is a founder-led, multidisciplinary
                                advisory firm serving public institutions, development
                                organisations, healthcare organisations, and private enterprises.
                            </p>

                            <p>
                                The firm works across project and programme management, procurement
                                and supply-chain advisory, digital transformation, healthcare
                                systems, and institutional strengthening.
                            </p>

                            <p>
                                Aidest exists to help organisations improve how they plan, procure,
                                implement, monitor, learn, and grow. Its work is designed not merely
                                to produce recommendations, but to strengthen the systems, tools,
                                decisions, and internal capabilities that enable lasting
                                performance.
                            </p>
                        </div>

                        <div className="mt-10 grid gap-5 sm:grid-cols-2">
                            <div className="border-aidest-border bg-aidest-surface rounded-[2rem] border p-6">
                                <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                    Our positioning
                                </p>

                                <h3 className="font-display text-aidest-navy mt-4 text-xl font-extrabold">
                                    Context-aware and implementation-focused
                                </h3>

                                <p className="text-aidest-muted mt-3 text-sm leading-7">
                                    We adapt every engagement to the client’s sector, institutional
                                    maturity, stakeholders, resources, risks, and desired outcomes.
                                </p>
                            </div>

                            <div className="border-aidest-border bg-aidest-surface-blue rounded-[2rem] border p-6">
                                <p className="text-aidest-blue text-xs font-extrabold tracking-[0.14em] uppercase">
                                    Our commitment
                                </p>

                                <h3 className="font-display text-aidest-navy mt-4 text-xl font-extrabold">
                                    Practical value beyond the engagement
                                </h3>

                                <p className="text-aidest-muted mt-3 text-sm leading-7">
                                    We aim to leave clients with stronger capability, clearer
                                    systems, and tools they can continue using internally.
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-aidest-navy relative isolate overflow-hidden text-white">
                <div
                    aria-hidden="true"
                    className="bg-aidest-grid absolute inset-0 -z-20 opacity-[0.08]"
                />

                <div
                    aria-hidden="true"
                    className="bg-aidest-blue/20 absolute -top-36 -left-36 -z-10 size-[30rem] rounded-full blur-[120px]"
                />

                <div
                    aria-hidden="true"
                    className="bg-aidest-green/15 absolute -right-40 -bottom-40 -z-10 size-[34rem] rounded-full blur-[130px]"
                />

                <Container size="wide">
                    <div className="grid gap-8 lg:grid-cols-2">
                        <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9">
                            <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                                Our vision
                            </p>

                            <h2 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                To be a leading catalyst for sustainable growth and operational
                                excellence across Africa.
                            </h2>

                            <p className="mt-6 leading-8 text-white/65">
                                We seek to deliver innovative solutions in project management,
                                technology, supply chain, and healthcare through trusted
                                professional expertise.
                            </p>
                        </article>

                        <article className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm sm:p-9">
                            <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                                Our mission
                            </p>

                            <h2 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                To empower organisations through tailored, high-impact consultancy
                                services.
                            </h2>

                            <p className="mt-6 leading-8 text-white/65">
                                We provide practical, data-driven solutions in project management,
                                supply chain, information technology, and healthcare to enhance
                                performance, drive value, and build resilient systems for our
                                clients.
                            </p>
                        </article>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container size="wide">
                    <div className="max-w-4xl">
                        <span className="eyebrow">Our values</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
                            Principles that guide how we advise, collaborate, and deliver.
                        </h2>

                        <p className="text-aidest-muted mt-5 max-w-3xl text-lg leading-8">
                            Our values shape our professional judgement, relationships, delivery
                            standards, and the long-term impact we seek to create for every client.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <div className="pt-2">
                                    <p className="text-aidest-navy font-bold">{step}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container size="wide">
                    <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                        <div>
                            <span className="eyebrow">Why choose Aidest</span>

                            <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
                                Professional expertise shaped around your goals, context, and
                                long-term success.
                            </h2>

                            <p className="text-aidest-muted mt-6 text-lg leading-8">
                                We combine multidisciplinary capability, contextual understanding,
                                evidence, and practical implementation support to help clients
                                achieve stronger and more sustainable outcomes.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            {reasonsToChooseUs.map((reason, index) => {
                                const Icon = reason.icon;

                                return (
                                    <article
                                        key={reason.title}
                                        className="group border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-card relative overflow-hidden rounded-[2rem] border p-6 transition duration-300 hover:-translate-y-1 sm:p-7"
                                    >
                                        <div className="flex items-start justify-between gap-5">
                                            <span className="text-aidest-blue ring-aidest-border group-hover:bg-aidest-navy group-hover:text-aidest-lime grid size-12 place-items-center rounded-2xl bg-white shadow-sm ring-1 transition">
                                                <Icon className="size-6" aria-hidden="true" />
                                            </span>

                                            <span className="font-display text-aidest-subtle text-sm font-extrabold">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <h3 className="font-display text-aidest-navy mt-7 text-xl font-extrabold">
                                            {reason.title}
                                        </h3>

                                        <p className="text-aidest-muted mt-3 text-sm leading-7">
                                            {reason.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </Container>
            </section>

            <section className="border-aidest-border bg-aidest-navy border-y text-white">
                <Container size="wide" className="grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
                    {sectors.map((organisation) => (
                        <div key={organisation} className="flex items-center gap-3 font-bold">
                            <span className="text-aidest-lime grid size-8 place-items-center rounded-full bg-white/10">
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
