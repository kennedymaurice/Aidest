import type { IconType } from "react-icons";
import {
    HiCheck,
    HiOutlineAcademicCap,
    HiOutlineBriefcase,
    HiOutlineChartBarSquare,
    HiOutlineClipboardDocumentCheck,
    HiOutlineLightBulb,
    HiOutlineScale,
    HiOutlineUserGroup,
} from "react-icons/hi2";

import { TeamCard } from "@/components/cards/TeamCard";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { team, type TeamMember } from "@/data/team";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const leadershipPrinciples = [
    {
        title: "Integrity",
        description:
            "Clear, responsible and professional engagement with clients, partners and stakeholders.",
        icon: HiOutlineScale,
    },
    {
        title: "Practical expertise",
        description:
            "Advice and analysis grounded in operational realities, professional knowledge and implementable solutions.",
        icon: HiOutlineBriefcase,
    },
    {
        title: "Collaborative delivery",
        description:
            "Different perspectives and professional strengths organised around the requirements of each assignment.",
        icon: HiOutlineUserGroup,
    },
    {
        title: "Sustainable value",
        description:
            "Solutions designed to strengthen internal capability and remain useful beyond the engagement.",
        icon: HiOutlineLightBulb,
    },
];

const collectiveCapabilities = [
    {
        title: "Consulting leadership",
        description:
            "Strategic direction, client coordination, quality oversight and structured management of advisory assignments.",
        icon: HiOutlineUserGroup,
    },
    {
        title: "Strategic procurement",
        description:
            "Support across procurement planning, governance, sourcing, supplier evaluation and value-focused decision-making.",
        icon: HiOutlineClipboardDocumentCheck,
    },
    {
        title: "Supply-chain analysis",
        description:
            "Analytical support for understanding supply-chain performance, supplier relationships, operational risks and improvement opportunities.",
        icon: HiOutlineChartBarSquare,
    },
    {
        title: "Project and operational delivery",
        description:
            "Structured support for implementation, accountability, performance monitoring and stronger organisational systems.",
        icon: HiOutlineBriefcase,
    },
];

export default function TeamPage() {
    useDocumentTitle("Our Team");

    const leadConsultant = team.find((member) => member.profileType === "featured");

    const supportingMembers = team.filter((member) => member.profileType === "simple");

    if (!leadConsultant) {
        return null;
    }

    return (
        <>
            <PageHeader
                eyebrow="Our Team"
                title="Consulting leadership strengthened by procurement and supply-chain expertise."
                description="Meet the professionals supporting Aidest’s work across strategic procurement, supply-chain analysis, project delivery, operational performance and institutional strengthening."
                breadcrumbs={[{ label: "Our Team" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container
                    size="wide"
                    className="grid gap-6 py-10 sm:py-12 md:grid-cols-2 xl:grid-cols-4"
                >
                    {leadershipPrinciples.map((principle) => {
                        const Icon = principle.icon;

                        return (
                            <article
                                key={principle.title}
                                className="border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-soft rounded-3xl border p-5 transition duration-300"
                            >
                                <span className="text-aidest-blue ring-aidest-border grid size-11 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                                    <Icon className="size-5" aria-hidden="true" />
                                </span>

                                <h2 className="font-display text-aidest-navy mt-5 text-lg font-extrabold">
                                    {principle.title}
                                </h2>

                                <p className="text-aidest-muted mt-2 text-sm leading-6">
                                    {principle.description}
                                </p>
                            </article>
                        );
                    })}
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container size="wide">
                    <div className="max-w-4xl">
                        <span className="eyebrow">Meet the team</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
                            Professionals contributing leadership, analysis and practical
                            supply-chain insight.
                        </h2>

                        <p className="text-aidest-muted mt-5 max-w-3xl text-lg leading-8">
                            Aidest combines founder-led consulting direction with professionals
                            supporting procurement and supply-chain analysis. Additional expertise
                            may be organised according to the scope and technical requirements of
                            each assignment.
                        </p>
                    </div>

                    <div className="mt-12">
                        <TeamCard member={leadConsultant} featured />
                    </div>

                    {supportingMembers.length > 0 && (
                        <div className="mt-8 grid gap-6 md:grid-cols-2">
                            {supportingMembers.map((member) => (
                                <SimpleTeamCard key={member.slug} member={member} />
                            ))}
                        </div>
                    )}
                </Container>
            </section>

            <section className="section-padding bg-aidest-surface">
                <Container size="wide">
                    <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
                        <div>
                            <span className="eyebrow">Collective expertise</span>

                            <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                A blend of strategic leadership and analytical supply-chain
                                capability.
                            </h2>

                            <p className="text-aidest-muted mt-6 text-lg leading-8">
                                The current team brings together consulting leadership, procurement
                                knowledge, supply-chain analysis and an emphasis on practical
                                organisational improvement.
                            </p>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                            {collectiveCapabilities.map((capability) => (
                                <CapabilityCard key={capability.title} capability={capability} />
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20"
                >
                    <div className="lg:sticky lg:top-32">
                        <span className="eyebrow">Founder &amp; Lead Consultant</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                            Leadership grounded in procurement, project delivery and organisational
                            performance.
                        </h2>

                        <p className="text-aidest-muted mt-6 text-lg leading-8">
                            Ochieng Omondi provides the strategic direction, client coordination and
                            quality oversight that anchors Aidest’s consulting engagements.
                        </p>
                    </div>

                    <div>
                        {leadConsultant.bio?.length ? (
                            <div className="text-aidest-muted space-y-6 text-lg leading-9">
                                {leadConsultant.bio.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        ) : null}

                        {leadConsultant.expertise?.length ? (
                            <div className="mt-12 grid gap-6 sm:grid-cols-2">
                                {leadConsultant.expertise.map((item) => (
                                    <article
                                        key={item.title}
                                        className="border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-soft rounded-[2rem] border p-6 transition duration-300"
                                    >
                                        <h3 className="font-display text-aidest-navy text-xl font-extrabold">
                                            {item.title}
                                        </h3>

                                        <p className="text-aidest-muted mt-3 text-sm leading-7">
                                            {item.description}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        ) : null}
                    </div>
                </Container>
            </section>

            {leadConsultant.qualifications?.length ? (
                <section className="section-padding bg-aidest-navy text-white">
                    <Container size="wide">
                        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                            <div>
                                <span className="eyebrow eyebrow-light">
                                    Lead consultant credentials
                                </span>

                                <h2 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                    Professional standing supporting credible consulting leadership.
                                </h2>

                                <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
                                    Ochieng’s academic and professional qualifications support
                                    Aidest’s leadership in procurement, supply-chain management and
                                    organisational advisory.
                                </p>
                            </div>

                            <div className="grid gap-5">
                                {leadConsultant.qualifications.map((qualification) => (
                                    <article
                                        key={qualification.abbreviation}
                                        className="flex items-start gap-5 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm"
                                    >
                                        <span className="bg-aidest-lime font-display text-aidest-navy grid size-14 shrink-0 place-items-center rounded-2xl text-sm font-extrabold">
                                            {qualification.abbreviation}
                                        </span>

                                        <div>
                                            <h3 className="font-display text-xl font-extrabold">
                                                {qualification.abbreviation}
                                            </h3>

                                            <p className="mt-2 leading-7 text-white/65">
                                                {qualification.label}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>

                        {leadConsultant.focusAreas?.length ? (
                            <div className="mt-16 border-t border-white/10 pt-12">
                                <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                                    Lead consultant focus areas
                                </p>

                                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    {leadConsultant.focusAreas.map((area) => (
                                        <div
                                            key={area}
                                            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-4 text-sm font-semibold text-white/75"
                                        >
                                            <HiCheck
                                                className="text-aidest-lime mt-0.5 size-5 shrink-0"
                                                aria-hidden="true"
                                            />

                                            {area}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : null}
                    </Container>
                </section>
            ) : null}

            <section className="section-padding bg-white">
                <Container size="wide" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div>
                        <span className="eyebrow">Our delivery model</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                            A core team strengthened by assignment-specific expertise.
                        </h2>
                    </div>

                    <div className="text-aidest-muted space-y-6 text-lg leading-8">
                        <p>
                            Aidest’s current team combines consulting leadership with procurement
                            and supply-chain analytical capability. The team works collaboratively
                            to understand client requirements, examine operational challenges and
                            support practical responses.
                        </p>

                        <p>
                            Ochieng Omondi leads client engagements and provides strategic direction
                            and quality oversight. Mwonya Meryl Adhiambo and Kongere Robert Okello
                            support the firm’s supply-chain analytical capability.
                        </p>

                        <p>
                            Where an engagement requires additional technical, sector or geographic
                            expertise, Aidest may organise suitable associates, subject-matter
                            specialists and delivery partners around the agreed scope.
                        </p>

                        <p>
                            This model allows consulting teams to remain proportionate,
                            multidisciplinary and accountable to the client’s actual priorities.
                        </p>
                    </div>
                </Container>
            </section>
        </>
    );
}

interface Capability {
    title: string;
    description: string;
    icon: IconType;
}

interface CapabilityCardProps {
    capability: Capability;
}

function CapabilityCard({ capability }: CapabilityCardProps) {
    const Icon = capability.icon;

    return (
        <article className="group border-aidest-border shadow-soft hover:border-aidest-blue/25 hover:shadow-card rounded-[2rem] border bg-white p-6 transition duration-300 hover:-translate-y-1">
            <span className="bg-aidest-surface-blue text-aidest-blue group-hover:bg-aidest-navy group-hover:text-aidest-lime grid size-12 place-items-center rounded-2xl transition">
                <Icon className="size-6" aria-hidden="true" />
            </span>

            <h3 className="font-display text-aidest-navy mt-5 text-xl font-extrabold">
                {capability.title}
            </h3>

            <p className="text-aidest-muted mt-3 text-sm leading-7">{capability.description}</p>
        </article>
    );
}

interface SimpleTeamCardProps {
    member: TeamMember;
}

function SimpleTeamCard({ member }: SimpleTeamCardProps) {
    return (
        <article className="group border-aidest-border shadow-soft hover:border-aidest-blue/25 hover:shadow-card grid overflow-hidden rounded-[2rem] border bg-white transition duration-300 hover:-translate-y-1 sm:grid-cols-[0.86fr_1.14fr]">
            <div className="bg-aidest-surface aspect-[4/4.4] overflow-hidden sm:aspect-auto sm:min-h-[360px]">
                {member.image ? (
                    <img
                        src={member.image}
                        alt={`Portrait of ${member.name}`}
                        loading="lazy"
                        className="size-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                    />
                ) : (
                    <div className="bg-aidest-surface-alt grid size-full place-items-center">
                        <HiOutlineUserGroup
                            className="text-aidest-blue size-16"
                            aria-hidden="true"
                        />
                    </div>
                )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                    {member.role}
                </p>

                <h3 className="font-display text-aidest-navy mt-3 text-2xl font-extrabold tracking-[-0.03em]">
                    {member.name}
                </h3>

                {member.credentials && (
                    <p className="text-aidest-blue mt-3 text-sm leading-6 font-bold">
                        {member.credentials}
                    </p>
                )}

                <div className="from-aidest-green to-aidest-blue mt-6 h-1 w-16 rounded-full bg-gradient-to-r" />
            </div>
        </article>
    );
}
