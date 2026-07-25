import {
    HiCheck,
    HiOutlineAcademicCap,
    HiOutlineBriefcase,
    HiOutlineLightBulb,
    HiOutlineScale,
} from "react-icons/hi2";

import { TeamCard } from "@/components/cards/TeamCard";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { team } from "@/data/team";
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
            "Advice grounded in operational realities, professional experience and implementable solutions.",
        icon: HiOutlineBriefcase,
    },
    {
        title: "Continuous learning",
        description:
            "An emphasis on evidence, professional development, evaluation and improvement.",
        icon: HiOutlineAcademicCap,
    },
    {
        title: "Sustainable value",
        description:
            "Solutions designed to strengthen internal capability and remain useful beyond the engagement.",
        icon: HiOutlineLightBulb,
    },
];

export default function TeamPage() {
    useDocumentTitle("Leadership");

    const leadConsultant = team[0];

    if (!leadConsultant) {
        return null;
    }

    return (
        <>
            <PageHeader
                eyebrow="Leadership"
                title="Founder-led expertise supported by a flexible multidisciplinary consulting model."
                description="Meet the professional leading Aidest's work in procurement, supply-chain management, project delivery, operational performance and institutional strengthening."
                breadcrumbs={[{ label: "Leadership" }]}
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
                    <TeamCard member={leadConsultant} featured />
                </Container>
            </section>

            <section className="section-padding bg-aidest-surface">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20"
                >
                    <div className="lg:sticky lg:top-32">
                        <span className="eyebrow">Professional profile</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                            Experience focused on stronger procurement, programmes and
                            organisational systems.
                        </h2>
                    </div>

                    <div>
                        <div className="text-aidest-muted space-y-6 text-lg leading-9">
                            {leadConsultant.bio.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>

                        <div className="mt-12 grid gap-6 sm:grid-cols-2">
                            {leadConsultant.expertise.map((item) => (
                                <article
                                    key={item.title}
                                    className="border-aidest-border shadow-soft rounded-[2rem] border bg-white p-6"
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
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-aidest-navy text-white">
                <Container size="wide">
                    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <div>
                            <span className="eyebrow eyebrow-light">Professional credentials</span>

                            <h2 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                Professional standing supporting credible consulting leadership.
                            </h2>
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

                    <div className="mt-16 border-t border-white/10 pt-12">
                        <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                            Areas of professional focus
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
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container size="wide" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div>
                        <span className="eyebrow">Our delivery model</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                            The right expertise for the requirements of each assignment.
                        </h2>
                    </div>

                    <div className="text-aidest-muted space-y-6 text-lg leading-8">
                        <p>
                            Aidest is presented honestly as a founder-led consultancy rather than as
                            a large permanent firm. Ochieng provides leadership, client coordination
                            and quality oversight across assignments.
                        </p>

                        <p>
                            Where an engagement requires additional technical or sector expertise,
                            Aidest can organise suitable associates, subject-matter specialists and
                            delivery partners around the agreed scope.
                        </p>

                        <p>
                            This model allows each consulting team to remain proportionate,
                            specialised and accountable to the client’s actual priorities.
                        </p>
                    </div>
                </Container>
            </section>
        </>
    );
}
