import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router";

import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { caseStudies } from "@/data/caseStudies";

export function CaseStudiesSection() {
    const featuredCaseStudies = caseStudies.filter((caseStudy) => caseStudy.featured).slice(0, 3);

    return (
        <section className="section-padding bg-white">
            <Container>
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeader
                        eyebrow="How we create value"
                        title="From complex organisational challenges to practical, sustainable solutions."
                        description="Explore illustrative engagements showing how Aidest's multidisciplinary expertise can strengthen projects, procurement systems, digital operations, healthcare programmes, and institutional performance."
                    />

                    <Link
                        to="/impact"
                        className="group text-aidest-blue hover:text-aidest-green inline-flex shrink-0 items-center gap-3 font-extrabold transition"
                    >
                        Explore all case studies
                        <span className="bg-aidest-surface-blue group-hover:bg-aidest-surface-green grid size-9 place-items-center rounded-full transition duration-300">
                            <HiArrowRight
                                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                                aria-hidden="true"
                            />
                        </span>
                    </Link>
                </div>

                <div className="mt-12 grid gap-6 lg:grid-cols-3">
                    {featuredCaseStudies.map((caseStudy) => (
                        <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />
                    ))}
                </div>

                <p className="text-aidest-muted mt-8 max-w-4xl text-sm leading-7">
                    These case studies illustrate the types of assignments and outcomes Aidest is
                    positioned to deliver. Client-specific engagements and verified results will be
                    added subject to approval and confidentiality requirements.
                </p>
            </Container>
        </section>
    );
}
