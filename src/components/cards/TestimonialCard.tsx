import { HiMiniStar } from "react-icons/hi2";

import type { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps {
    testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
    return (
        <figure className="surface-card h-full p-7 sm:p-9">
            <div className="text-aidest-lime flex gap-1" aria-label="Five-star testimonial">
                {Array.from({ length: 5 }).map((_, index) => (
                    <HiMiniStar key={index} className="size-5" aria-hidden="true" />
                ))}
            </div>
            <blockquote className="text-aidest-navy mt-6 text-lg leading-8 font-semibold">
                “{testimonial.quote}”
            </blockquote>
            <figcaption className="mt-7">
                <p className="text-aidest-navy font-bold">{testimonial.name}</p>
                <p className="text-aidest-muted mt-1 text-sm">
                    {testimonial.role}, {testimonial.organisation}
                </p>
            </figcaption>
        </figure>
    );
}
