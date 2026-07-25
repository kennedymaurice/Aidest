import {
    HiCheck,
    HiOutlineBriefcase,
    HiOutlineGlobeEuropeAfrica,
    HiOutlineLightBulb,
    HiOutlineUserGroup,
} from "react-icons/hi2";

import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const opportunities = [
    {
        title: "Associate consultants",
        description:
            "Experienced professionals who can support client assignments within their areas of technical or sector expertise.",
        icon: HiOutlineBriefcase,
    },
    {
        title: "Subject-matter specialists",
        description:
            "Specialists in procurement, projects, digital systems, healthcare, research, monitoring, evaluation, and institutional development.",
        icon: HiOutlineLightBulb,
    },
    {
        title: "Project-based professionals",
        description:
            "Consultants and practitioners available for defined assignments, fieldwork, facilitation, research, analysis, or implementation support.",
        icon: HiOutlineUserGroup,
    },
    {
        title: "Regional expertise",
        description:
            "Professionals who understand African institutions, markets, communities, policy environments, and delivery realities.",
        icon: HiOutlineGlobeEuropeAfrica,
    },
];

const expectations = [
    "Demonstrable professional or technical expertise",
    "Integrity, accountability, and professional judgement",
    "Strong communication and collaboration skills",
    "Ability to work independently and within multidisciplinary teams",
    "Commitment to practical and evidence-informed solutions",
    "Respect for client confidentiality and assignment requirements",
];

export default function CareersPage() {
    useDocumentTitle("Careers");

    return (
        <>
            <PageHeader
                eyebrow="Careers & Associates"
                title="Bring your expertise to assignments that strengthen organisations and communities."
                description="Aidest welcomes expressions of interest from consultants, specialists, researchers, facilitators, and professionals interested in project-based and associate opportunities."
                breadcrumbs={[{ label: "Careers" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container
                    size="wide"
                    className="grid gap-6 py-10 sm:py-12 md:grid-cols-2 xl:grid-cols-4"
                >
                    {opportunities.map((opportunity) => {
                        const Icon = opportunity.icon;

                        return (
                            <article
                                key={opportunity.title}
                                className="border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-soft rounded-3xl border p-5 transition duration-300 hover:-translate-y-1"
                            >
                                <span className="text-aidest-blue ring-aidest-border grid size-11 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                                    <Icon className="size-5" aria-hidden="true" />
                                </span>

                                <h2 className="font-display text-aidest-navy mt-5 text-lg font-extrabold">
                                    {opportunity.title}
                                </h2>

                                <p className="text-aidest-muted mt-3 text-sm leading-7">
                                    {opportunity.description}
                                </p>
                            </article>
                        );
                    })}
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16"
                >
                    <div className="lg:sticky lg:top-32">
                        <span className="eyebrow">Join our professional network</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-4xl font-extrabold tracking-[-0.045em] text-balance sm:text-5xl">
                            Share your expertise and professional interests.
                        </h2>

                        <p className="text-aidest-muted mt-6 text-lg leading-8">
                            Aidest is building a flexible network of professionals who can
                            contribute to client assignments according to their expertise,
                            experience, location, and availability.
                        </p>

                        <p className="text-aidest-muted mt-5 leading-8">
                            Submitting an expression of interest does not constitute an employment
                            offer. It allows Aidest to understand your professional background and
                            contact you when a suitable assignment or collaboration opportunity
                            arises.
                        </p>

                        <div className="border-aidest-border bg-aidest-surface mt-9 rounded-[2rem] border p-6 sm:p-7">
                            <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                What we value
                            </p>

                            <ul className="mt-5 space-y-4">
                                {expectations.map((expectation) => (
                                    <li
                                        key={expectation}
                                        className="text-aidest-ink flex items-start gap-3 text-sm leading-6"
                                    >
                                        <span className="bg-aidest-surface-green text-aidest-green mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                                            <HiCheck className="size-3.5" aria-hidden="true" />
                                        </span>

                                        {expectation}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <CareerApplicationForm />
                </Container>
            </section>
        </>
    );
}
