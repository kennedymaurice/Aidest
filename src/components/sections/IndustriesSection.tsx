import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router";

import { IndustryCard } from "@/components/cards/IndustryCard";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { industries } from "@/data/industries";

export function IndustriesSection() {
    return (
        <section className="section-padding bg-aidest-surface-alt">
            <Container size="wide">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeader
                        eyebrow="Industries"
                        title="Context-aware solutions for organisations working across vital sectors."
                        description="Aidest adapts its advisory approach to each sector's institutional realities, stakeholder environment, operating constraints, and performance priorities."
                    />

                    <Link
                        to="/industries"
                        className="group text-aidest-blue hover:text-aidest-green inline-flex shrink-0 items-center gap-3 font-extrabold transition"
                    >
                        Explore all industries
                        <span className="group-hover:bg-aidest-surface-green grid size-9 place-items-center rounded-full bg-white transition">
                            <HiArrowRight
                                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                                aria-hidden="true"
                            />
                        </span>
                    </Link>
                </div>

                <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
                    {industries.map((industry, index) => (
                        <IndustryCard key={industry.slug} industry={industry} index={index} />
                    ))}
                </div>
            </Container>
        </section>
    );
}
