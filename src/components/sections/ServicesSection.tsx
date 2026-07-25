import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router";

import { ServiceCard } from "@/components/cards/ServiceCard";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { services } from "@/data/services";

export function ServicesSection() {
    return (
        <section className="section-padding bg-white">
            <Container size="wide">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeader
                        eyebrow="Our capabilities"
                        title="Connected expertise for complex organisational challenges."
                        description="Aidest combines project delivery, procurement, technology, and healthcare advisory to help institutions strengthen performance and achieve sustainable results."
                    />

                    <Link
                        to="/services"
                        className="group text-aidest-blue hover:text-aidest-green inline-flex shrink-0 items-center gap-3 font-extrabold transition"
                    >
                        Explore all services
                        <span className="bg-aidest-surface-blue group-hover:bg-aidest-surface-green grid size-9 place-items-center rounded-full transition">
                            <HiArrowRight
                                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                                aria-hidden="true"
                            />
                        </span>
                    </Link>
                </div>

                <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
                    {services.map((service, index) => (
                        <ServiceCard key={service.slug} service={service} index={index} />
                    ))}
                </div>
            </Container>
        </section>
    );
}
