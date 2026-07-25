import {
    HiOutlineBuildingOffice2,
    HiOutlineGlobeEuropeAfrica,
    HiOutlineLightBulb,
} from "react-icons/hi2";

import { IndustryCard } from "@/components/cards/IndustryCard";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { industries } from "@/data/industries";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const industryPrinciples = [
    {
        title: "Sector understanding",
        description:
            "We consider the policies, stakeholders, incentives, risks, delivery systems, and institutional realities shaping each sector.",
        icon: HiOutlineGlobeEuropeAfrica,
    },
    {
        title: "Organisational relevance",
        description:
            "Our recommendations respond to the organisation's actual capacity, systems, resources, and operating environment.",
        icon: HiOutlineBuildingOffice2,
    },
    {
        title: "Practical implementation",
        description:
            "We translate advisory recommendations into realistic processes, tools, responsibilities, and implementation steps.",
        icon: HiOutlineLightBulb,
    },
];

export default function IndustriesPage() {
    useDocumentTitle("Industries");

    return (
        <>
            <PageHeader
                eyebrow="Industries"
                title="Consulting solutions adapted to distinct institutional environments."
                description="Aidest serves public institutions, development organisations, healthcare organisations, and private enterprises through context-responsive multidisciplinary advisory."
                breadcrumbs={[{ label: "Industries" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container size="wide" className="grid gap-6 py-10 sm:py-12 md:grid-cols-3">
                    {industryPrinciples.map((principle) => {
                        const Icon = principle.icon;

                        return (
                            <article
                                key={principle.title}
                                className="border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-soft flex items-start gap-4 rounded-3xl border p-5 transition duration-300"
                            >
                                <span className="text-aidest-blue ring-aidest-border grid size-12 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                                    <Icon className="size-6" aria-hidden="true" />
                                </span>

                                <div>
                                    <h2 className="font-display text-aidest-navy text-lg font-extrabold">
                                        {principle.title}
                                    </h2>

                                    <p className="text-aidest-muted mt-2 text-sm leading-6">
                                        {principle.description}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container size="wide">
                    <div className="max-w-4xl">
                        <span className="eyebrow">Sector expertise</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.045em] text-balance sm:text-4xl lg:text-5xl">
                            Stronger outcomes begin with understanding the environment in which
                            organisations operate.
                        </h2>

                        <p className="text-aidest-muted mt-5 max-w-3xl text-lg leading-8">
                            The same advisory model cannot be applied equally to every organisation.
                            Aidest adapts its methods, recommendations, and implementation support
                            to the specific realities of each industry and institution.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-8 md:grid-cols-2">
                        {industries.map((industry, index) => (
                            <IndustryCard
                                key={industry.slug}
                                industry={industry}
                                index={index}
                                featured
                            />
                        ))}
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-aidest-surface">
                <Container size="wide" className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div>
                        <span className="eyebrow">Why context matters</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                            Sector knowledge strengthens the quality of every recommendation.
                        </h2>
                    </div>

                    <div className="text-aidest-muted space-y-6 text-lg leading-8">
                        <p>
                            Institutional challenges are shaped by governance, regulation, funding
                            structures, stakeholder expectations, workforce capability, technology,
                            and service-delivery realities.
                        </p>

                        <p>
                            Aidest therefore begins by understanding how the organisation works
                            within its sector before proposing new systems, processes, programmes,
                            or technologies.
                        </p>

                        <p>
                            This allows each engagement to remain ambitious while also being
                            practical, implementable, and sustainable.
                        </p>
                    </div>
                </Container>
            </section>
        </>
    );
}
