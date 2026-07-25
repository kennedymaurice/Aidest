import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router";

import { buttonStyles } from "@/components/common/Button";
import { Container } from "@/components/common/Container";

export function ConsultationCTA() {
    return (
        <section className="pb-16 sm:pb-20">
            <Container>
                <div className="bg-aidest-glow bg-aidest-grid rounded-5xl px-6 py-12 text-white shadow-lift sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14 lg:py-16">
                    <div className="max-w-3xl">
                        <p className="text-aidest-lime text-xs font-extrabold tracking-[0.18em] uppercase">
                            Start a conversation
                        </p>
                        <h2 className="mt-4 text-balance font-display text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">
                            Let us understand the challenge before proposing the solution.
                        </h2>
                        <p className="mt-5 text-lg leading-8 text-white/70">
                            Share your organisation’s priorities, assignment, or systems challenge
                            with Aidest.
                        </p>
                    </div>
                    <Link
                        to="/consultation"
                        className={buttonStyles({
                            variant: "primary",
                            size: "lg",
                            className: "mt-8 shrink-0 lg:mt-0",
                        })}
                    >
                        Request Consultation
                        <HiArrowRight className="size-5" aria-hidden="true" />
                    </Link>
                </div>
            </Container>
        </section>
    );
}
