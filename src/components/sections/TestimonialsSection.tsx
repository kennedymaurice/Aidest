import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { SectionHeader } from "@/components/common/SectionHeader";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
    return (
        <section className="section-padding bg-aidest-surface-alt">
            <Container>
                <SectionHeader
                    eyebrow="Client perspectives"
                    title="Credible testimonials, presented with appropriate attribution."
                    description="Only approved and verifiable testimonials should be published in the production website."
                />
                {testimonials.length > 0 ? (
                    <div className="mt-12 grid gap-6 lg:grid-cols-3">
                        {testimonials.map((testimonial) => (
                            <TestimonialCard
                                key={`${testimonial.name}-${testimonial.organisation}`}
                                testimonial={testimonial}
                            />
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        className="mt-12"
                        title="Testimonials awaiting verification"
                        description="The testimonial component is ready for approved names, roles, organisations, and quotations."
                    />
                )}
            </Container>
        </section>
    );
}
