import {
    HiArrowLeft,
    HiArrowRight,
    HiCheck,
    HiOutlineBuildingOffice2,
    HiOutlineCheckBadge,
    HiOutlineExclamationTriangle,
    HiOutlineUserGroup,
} from "react-icons/hi2";
import { Link, Navigate, useParams } from "react-router";

import { ServiceCard } from "@/components/cards/ServiceCard";
import { Container } from "@/components/common/Container";
import { services } from "@/data/services";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function ServiceDetailsPage() {
    const { slug } = useParams();

    const service = services.find((item) => item.slug === slug);

    useDocumentTitle(service?.shortTitle ?? "Service");

    if (!service) {
        return <Navigate to="/404" replace />;
    }

    const Icon = service.icon;

    const relatedServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);

    return (
        <>
            <section className="bg-aidest-navy relative isolate overflow-hidden text-white">
                {service.image && (
                    <div className="absolute inset-0 -z-30">
                        <img
                            src={service.image}
                            alt=""
                            className="size-full object-cover object-center"
                        />
                    </div>
                )}

                <div className="bg-aidest-navy/78 absolute inset-0 -z-20" />

                <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(3,48,92,0.99)_0%,rgba(3,48,92,0.93)_48%,rgba(3,48,92,0.56)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(3,48,92,0.97)_0%,rgba(3,48,92,0.84)_100%)]" />

                <div className="bg-aidest-grid absolute inset-0 -z-10 opacity-30" />

                <div
                    aria-hidden="true"
                    className="bg-aidest-lime/15 absolute -top-28 -right-24 -z-10 size-[28rem] rounded-full blur-[110px]"
                />

                <Container size="wide" className="relative py-16 sm:py-20 lg:py-24">
                    <Link
                        to="/services"
                        className="hover:text-aidest-lime inline-flex items-center gap-2 text-sm font-bold text-white/65 transition"
                    >
                        <HiArrowLeft className="size-4" aria-hidden="true" />
                        Back to services
                    </Link>

                    <div className="mt-10 max-w-5xl">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-aidest-lime grid size-12 place-items-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
                                <Icon className="size-6" aria-hidden="true" />
                            </span>

                            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-extrabold tracking-[0.15em] text-white/75 uppercase backdrop-blur-md">
                                Aidest Consulting Service
                            </span>
                        </div>

                        <h1 className="font-display mt-7 max-w-[18ch] text-2xl leading-[1.02] font-extrabold tracking-[-0.055em] text-balance text-white sm:text-3xl lg:text-5xl">
                            {service.title}
                        </h1>

                        <p className="mt-7 max-w-3xl text-lg leading-8 text-pretty text-white/72 sm:text-xl">
                            {service.description}
                        </p>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <Link
                                to="/consultation"
                                className="group bg-aidest-lime text-aidest-navy shadow-soft inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-6 font-extrabold transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                            >
                                Discuss this service
                                <HiArrowRight
                                    className="size-5 transition-transform group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Link>

                            <Link
                                to="/contact"
                                className="hover:text-aidest-navy inline-flex min-h-14 items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 font-extrabold text-white backdrop-blur-md transition hover:bg-white"
                            >
                                Contact Aidest
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16"
                >
                    <aside className="lg:sticky lg:top-32">
                        <div className="border-aidest-border bg-aidest-surface shadow-soft overflow-hidden rounded-[2rem] border">
                            {service.image && (
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="size-full object-cover"
                                    />
                                </div>
                            )}

                            <div className="p-6 sm:p-7">
                                <p className="text-aidest-green text-xs font-extrabold tracking-[0.15em] uppercase">
                                    Service overview
                                </p>

                                <p className="text-aidest-muted mt-4 leading-7">
                                    {service.summary}
                                </p>

                                <div className="border-aidest-border mt-6 border-t pt-6">
                                    <p className="text-aidest-subtle text-xs font-extrabold tracking-[0.12em] uppercase">
                                        Suitable for
                                    </p>

                                    <ul className="mt-4 space-y-3">
                                        {service.audiences.slice(0, 5).map((audience) => (
                                            <li
                                                key={audience}
                                                className="text-aidest-ink flex items-start gap-3 text-sm font-semibold"
                                            >
                                                <HiOutlineBuildingOffice2
                                                    className="text-aidest-green mt-0.5 size-5 shrink-0"
                                                    aria-hidden="true"
                                                />

                                                {audience}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link
                                    to="/consultation"
                                    className="group bg-aidest-navy hover:bg-aidest-blue mt-7 flex min-h-12 items-center justify-between gap-3 rounded-full px-5 text-sm font-extrabold text-white transition duration-300"
                                >
                                    Request a consultation
                                    <HiArrowRight
                                        className="size-4 transition-transform group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </div>
                    </aside>

                    <div>
                        <span className="eyebrow">Service overview</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                            Support designed around institutional realities and practical delivery.
                        </h2>

                        <p className="text-aidest-muted mt-6 text-lg leading-9">
                            {service.overview}
                        </p>

                        <div className="mt-12 grid gap-6 md:grid-cols-2">
                            <section className="border-aidest-border shadow-soft rounded-[2rem] border bg-white p-6 sm:p-8">
                                <span className="bg-aidest-surface-blue text-aidest-blue grid size-12 place-items-center rounded-2xl">
                                    <HiOutlineCheckBadge className="size-6" aria-hidden="true" />
                                </span>

                                <h3 className="font-display text-aidest-navy mt-6 text-2xl font-extrabold">
                                    Core capabilities
                                </h3>

                                <ul className="mt-6 space-y-3">
                                    {service.capabilities.map((capability) => (
                                        <li
                                            key={capability}
                                            className="text-aidest-muted flex items-start gap-3 text-sm leading-6"
                                        >
                                            <span className="bg-aidest-surface-green text-aidest-green mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                                                <HiCheck className="size-3.5" aria-hidden="true" />
                                            </span>

                                            {capability}
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section className="border-aidest-border bg-aidest-surface shadow-soft rounded-[2rem] border p-6 sm:p-8">
                                <span className="text-aidest-green ring-aidest-border grid size-12 place-items-center rounded-2xl bg-white ring-1">
                                    <HiOutlineExclamationTriangle
                                        className="size-6"
                                        aria-hidden="true"
                                    />
                                </span>

                                <h3 className="font-display text-aidest-navy mt-6 text-2xl font-extrabold">
                                    Challenges we help address
                                </h3>

                                <ul className="mt-6 space-y-3">
                                    {service.challenges.map((challenge) => (
                                        <li
                                            key={challenge}
                                            className="text-aidest-muted flex items-start gap-3 text-sm leading-6"
                                        >
                                            <span className="bg-aidest-blue mt-2 size-1.5 shrink-0 rounded-full" />
                                            {challenge}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-aidest-surface">
                <Container size="wide">
                    <div className="max-w-4xl">
                        <span className="eyebrow">Expected value</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
                            Outcomes designed to strengthen both immediate performance and long-term
                            institutional capability.
                        </h2>
                    </div>

                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {service.outcomes.map((outcome, index) => (
                            <article
                                key={outcome}
                                className="border-aidest-border shadow-soft rounded-3xl border bg-white p-6"
                            >
                                <span className="font-display text-aidest-green text-sm font-extrabold">
                                    0{index + 1}
                                </span>

                                <h3 className="font-display text-aidest-navy mt-5 text-xl leading-7 font-extrabold">
                                    {outcome}
                                </h3>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-aidest-navy text-white">
                <Container size="wide">
                    <div className="max-w-4xl">
                        <span className="eyebrow eyebrow-light">Our consulting process</span>

                        <h2 className="font-display mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
                            A structured approach from understanding the challenge to strengthening
                            internal capability.
                        </h2>
                    </div>

                    <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {service.process.map((step, index) => (
                            <li
                                key={step.title}
                                className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-7"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-aidest-lime text-sm font-extrabold">
                                        0{index + 1}
                                    </span>

                                    <span className="text-aidest-lime grid size-9 place-items-center rounded-full bg-white/10">
                                        <HiOutlineUserGroup className="size-5" aria-hidden="true" />
                                    </span>
                                </div>

                                <h3 className="font-display mt-8 text-2xl font-extrabold">
                                    {step.title}
                                </h3>

                                <p className="mt-4 leading-7 text-white/65">{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </Container>
            </section>

            {relatedServices.length > 0 && (
                <section className="section-padding bg-white">
                    <Container size="wide">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                            <div className="max-w-3xl">
                                <span className="eyebrow">Related services</span>

                                <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                    Explore Aidest’s other connected advisory capabilities.
                                </h2>
                            </div>

                            <Link
                                to="/services"
                                className="group text-aidest-blue hover:text-aidest-green inline-flex items-center gap-2 font-extrabold transition"
                            >
                                View all services
                                <HiArrowRight
                                    className="size-5 transition-transform group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Link>
                        </div>

                        <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                            {relatedServices.map((item, index) => (
                                <ServiceCard key={item.slug} service={item} index={index} />
                            ))}
                        </div>
                    </Container>
                </section>
            )}
        </>
    );
}
