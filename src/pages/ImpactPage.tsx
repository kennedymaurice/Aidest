import { HiOutlineBriefcase, HiOutlineGlobeAmericas, HiOutlineLightBulb } from "react-icons/hi2";

import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { caseStudies } from "@/data/caseStudies";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const impactHighlights = [
    {
        title: "Multidisciplinary expertise",
        description:
            "Integrated support across projects, procurement, digital transformation, healthcare, and institutional strengthening.",
        icon: HiOutlineBriefcase,
    },
    {
        title: "Context-responsive delivery",
        description:
            "Solutions shaped around organisational realities, stakeholder environments, and implementation constraints.",
        icon: HiOutlineGlobeAmericas,
    },
    {
        title: "Practical outcomes",
        description:
            "Recommendations designed to improve systems, strengthen delivery, and build sustainable institutional capability.",
        icon: HiOutlineLightBulb,
    },
];

export default function ImpactPage() {
    useDocumentTitle("Impact");

    const featuredCaseStudies = caseStudies.filter((caseStudy) => caseStudy.featured);
    const additionalCaseStudies = caseStudies.filter((caseStudy) => !caseStudy.featured);

    return (
        <>
            <PageHeader
                eyebrow="Our impact"
                title="Turning complex organisational challenges into practical, sustainable solutions."
                description="Explore illustrative case studies showing how Aidest's multidisciplinary consulting approach can strengthen programmes, systems, institutions, and service delivery."
                breadcrumbs={[{ label: "Impact" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container size="wide" className="grid gap-6 py-10 sm:py-12 md:grid-cols-3">
                    {impactHighlights.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.title}
                                className="border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-soft flex items-start gap-4 rounded-3xl border p-5 transition duration-300"
                            >
                                <span className="text-aidest-blue ring-aidest-border grid size-12 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                                    <Icon className="size-6" aria-hidden="true" />
                                </span>

                                <div>
                                    <h2 className="font-display text-aidest-navy text-lg font-extrabold">
                                        {item.title}
                                    </h2>

                                    <p className="text-aidest-muted mt-2 text-sm leading-6">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container size="wide">
                    {caseStudies.length > 0 ? (
                        <>
                            {featuredCaseStudies.length > 0 && (
                                <div>
                                    <div className="max-w-3xl">
                                        <span className="eyebrow">Featured engagements</span>

                                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
                                            Selected examples of how Aidest creates organisational
                                            value.
                                        </h2>

                                        <p className="text-aidest-muted mt-5 text-lg leading-8">
                                            These illustrative assignments demonstrate how Aidest
                                            can diagnose institutional challenges, design practical
                                            interventions, and support measurable improvements.
                                        </p>
                                    </div>

                                    <div className="mt-12 grid gap-7 lg:grid-cols-3">
                                        {featuredCaseStudies.map((caseStudy) => (
                                            <CaseStudyCard
                                                key={caseStudy.slug}
                                                caseStudy={caseStudy}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {additionalCaseStudies.length > 0 && (
                                <div className="border-aidest-border mt-20 border-t pt-16">
                                    <div className="max-w-3xl">
                                        <span className="eyebrow">More case studies</span>

                                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                            Additional areas where Aidest can support institutions.
                                        </h2>
                                    </div>

                                    <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                                        {additionalCaseStudies.map((caseStudy) => (
                                            <CaseStudyCard
                                                key={caseStudy.slug}
                                                caseStudy={caseStudy}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="border-aidest-border bg-aidest-surface-blue mt-14 rounded-3xl border px-6 py-5 sm:px-8">
                                <p className="text-aidest-muted text-sm leading-7">
                                    These case studies illustrate the types of assignments Aidest is
                                    positioned to undertake. Client identities, verified performance
                                    figures, and completed engagements should be published only
                                    after approval and subject to confidentiality requirements.
                                </p>
                            </div>
                        </>
                    ) : (
                        <EmptyState
                            title="Impact content awaiting approval"
                            description="The page structure is complete and ready for verified projects and measurable outcomes."
                        />
                    )}
                </Container>
            </section>
        </>
    );
}
