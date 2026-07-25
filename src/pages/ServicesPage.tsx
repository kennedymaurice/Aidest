import { HiOutlineChartBarSquare, HiOutlineCog6Tooth, HiOutlineLightBulb } from "react-icons/hi2";

import { ServiceCard } from "@/components/cards/ServiceCard";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { services } from "@/data/services";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const servicePrinciples = [
    {
        title: "Strategic clarity",
        description:
            "We connect institutional priorities to practical strategies, clear responsibilities, and realistic delivery plans.",
        icon: HiOutlineLightBulb,
    },
    {
        title: "Integrated delivery",
        description:
            "Our service areas work together, allowing organisations to address interconnected operational and institutional challenges.",
        icon: HiOutlineCog6Tooth,
    },
    {
        title: "Measurable value",
        description:
            "Every engagement is structured around stronger systems, clearer performance, and sustainable organisational outcomes.",
        icon: HiOutlineChartBarSquare,
    },
];

export default function ServicesPage() {
    useDocumentTitle("Services");

    return (
        <>
            <PageHeader
                eyebrow="Our services"
                title="Connected advisory capabilities for complex organisational priorities."
                description="Aidest supports institutions through practical consulting solutions spanning project management, procurement, digital transformation, and healthcare systems."
                breadcrumbs={[{ label: "Services" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container size="wide" className="grid gap-6 py-10 sm:py-12 md:grid-cols-3">
                    {servicePrinciples.map((principle) => {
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
                        <span className="eyebrow">Our capabilities</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.045em] text-balance sm:text-4xl lg:text-5xl">
                            Practical advisory support across four connected service areas.
                        </h2>

                        <p className="text-aidest-muted mt-5 max-w-3xl text-lg leading-8">
                            Organisations rarely face isolated challenges. Project performance,
                            procurement, technology, institutional capacity, and service delivery
                            often influence one another. Aidest brings these areas together within
                            one multidisciplinary consulting approach.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-8 md:grid-cols-2">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={service.slug}
                                service={service}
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
                        <span className="eyebrow">How we engage</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                            Consulting that begins with the organisation, not a predetermined
                            solution.
                        </h2>
                    </div>

                    <div className="text-aidest-muted space-y-6 text-lg leading-8">
                        <p>
                            Every engagement begins with understanding the organisation’s context,
                            stakeholders, priorities, existing systems, and delivery constraints.
                        </p>

                        <p>
                            Aidest then defines an approach proportionate to the assignment. This
                            may involve assessment, strategy, facilitation, process redesign,
                            programme support, implementation guidance, capacity building, or
                            performance review.
                        </p>

                        <p>
                            The objective is to leave the organisation with clearer direction,
                            stronger internal systems, and practical capability that remains
                            valuable after the engagement.
                        </p>
                    </div>
                </Container>
            </section>
        </>
    );
}
