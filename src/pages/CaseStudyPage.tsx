import {
    HiArrowLeft,
    HiArrowRight,
    HiOutlineBriefcase,
    HiOutlineLightBulb,
    HiOutlineMapPin,
    HiOutlinePresentationChartLine,
} from "react-icons/hi2";
import { Link, Navigate, useParams } from "react-router";

import { CaseStudyCard } from "@/components/cards/CaseStudyCard";
import { Container } from "@/components/common/Container";
import { caseStudies } from "@/data/caseStudies";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const sections = [
    {
        key: "challenge",
        title: "The challenge",
        eyebrow: "What needed to change",
        icon: HiOutlineBriefcase,
    },
    {
        key: "intervention",
        title: "Aidest’s intervention",
        eyebrow: "Our proposed approach",
        icon: HiOutlineLightBulb,
    },
    {
        key: "result",
        title: "Expected result",
        eyebrow: "The value created",
        icon: HiOutlinePresentationChartLine,
    },
] as const;

export default function CaseStudyPage() {
    const { slug } = useParams();

    const caseStudy = caseStudies.find((item) => item.slug === slug);

    useDocumentTitle(caseStudy?.title ?? "Case Study");

    if (!caseStudy) {
        return <Navigate to="/404" replace />;
    }

    const relatedCaseStudies = caseStudies
        .filter((item) => item.slug !== caseStudy.slug)
        .filter((item) => item.sector === caseStudy.sector || item.featured === caseStudy.featured)
        .slice(0, 3);

    return (
        <>
            <section className="bg-aidest-navy relative isolate overflow-hidden text-white">
                {caseStudy.image && (
                    <div className="absolute inset-0 -z-30">
                        <img
                            src={caseStudy.image}
                            alt=""
                            className="size-full object-cover object-center"
                        />
                    </div>
                )}

                <div className="bg-aidest-navy/78 absolute inset-0 -z-20" />

                <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(3,48,92,0.98)_0%,rgba(3,48,92,0.92)_48%,rgba(3,48,92,0.58)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(3,48,92,0.96)_0%,rgba(3,48,92,0.82)_100%)]" />

                <div className="bg-aidest-grid absolute inset-0 -z-10 opacity-30" />

                <div
                    aria-hidden="true"
                    className="bg-aidest-lime/15 absolute -top-32 -right-20 -z-10 size-[28rem] rounded-full blur-[110px]"
                />

                <Container size="wide" className="relative py-16 sm:py-20 lg:py-24">
                    <Link
                        to="/impact"
                        className="hover:text-aidest-lime inline-flex items-center gap-2 text-sm font-bold text-white/65 transition"
                    >
                        <HiArrowLeft className="size-4" aria-hidden="true" />
                        Back to impact
                    </Link>

                    <div className="mt-10 max-w-5xl">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-aidest-lime rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-extrabold tracking-[0.14em] uppercase backdrop-blur-md">
                                {caseStudy.sector}
                            </span>

                            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white/70 backdrop-blur-md">
                                <HiOutlineMapPin
                                    className="text-aidest-lime size-4"
                                    aria-hidden="true"
                                />
                                {caseStudy.location}
                            </span>
                        </div>

                        <h1 className="font-display mt-6 max-w-[18ch] text-4xl leading-[1.02] font-extrabold tracking-[-0.055em] text-balance text-white sm:text-5xl lg:text-7xl">
                            {caseStudy.title}
                        </h1>

                        <p className="mt-7 max-w-3xl text-lg leading-8 text-pretty text-white/72 sm:text-xl">
                            {caseStudy.summary}
                        </p>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16"
                >
                    <aside className="lg:sticky lg:top-32">
                        <div className="border-aidest-border bg-aidest-surface shadow-soft overflow-hidden rounded-[2rem] border">
                            {caseStudy.image ? (
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img
                                        src={caseStudy.image}
                                        alt={caseStudy.title}
                                        className="size-full object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="bg-aidest-gradient grid aspect-[4/3] place-items-center text-white">
                                    <span className="font-display text-2xl font-extrabold">
                                        Aidest Case Study
                                    </span>
                                </div>
                            )}

                            <div className="p-6 sm:p-7">
                                <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                    Assignment overview
                                </p>

                                <dl className="mt-6 space-y-5">
                                    <div>
                                        <dt className="text-aidest-subtle text-xs font-extrabold tracking-[0.1em] uppercase">
                                            Sector
                                        </dt>
                                        <dd className="text-aidest-navy mt-1.5 font-bold">
                                            {caseStudy.sector}
                                        </dd>
                                    </div>

                                    <div>
                                        <dt className="text-aidest-subtle text-xs font-extrabold tracking-[0.1em] uppercase">
                                            Location
                                        </dt>
                                        <dd className="text-aidest-navy mt-1.5 flex items-center gap-2 font-bold">
                                            <HiOutlineMapPin
                                                className="text-aidest-green size-4"
                                                aria-hidden="true"
                                            />
                                            {caseStudy.location}
                                        </dd>
                                    </div>

                                    <div>
                                        <dt className="text-aidest-subtle text-xs font-extrabold tracking-[0.1em] uppercase">
                                            Service focus
                                        </dt>
                                        <dd className="text-aidest-navy mt-1.5 font-bold">
                                            Multidisciplinary advisory
                                        </dd>
                                    </div>
                                </dl>

                                <Link
                                    to="/consultation"
                                    className="group bg-aidest-navy hover:bg-aidest-blue mt-7 flex min-h-12 items-center justify-between gap-3 rounded-full px-5 text-sm font-extrabold text-white transition duration-300"
                                >
                                    Discuss a similar assignment
                                    <HiArrowRight
                                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </div>
                    </aside>

                    <article className="space-y-8">
                        {sections.map((section, index) => {
                            const Icon = section.icon;
                            const content = caseStudy[section.key];

                            return (
                                <section
                                    key={section.key}
                                    className="border-aidest-border shadow-soft rounded-[2rem] border bg-white p-6 sm:p-8 lg:p-10"
                                >
                                    <div className="flex items-start gap-4">
                                        <span className="bg-aidest-surface-blue text-aidest-blue grid size-12 shrink-0 place-items-center rounded-2xl">
                                            <Icon className="size-6" aria-hidden="true" />
                                        </span>

                                        <div>
                                            <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                                0{index + 1} · {section.eyebrow}
                                            </p>

                                            <h2 className="font-display text-aidest-navy mt-2 text-3xl font-extrabold tracking-[-0.035em]">
                                                {section.title}
                                            </h2>
                                        </div>
                                    </div>

                                    <p className="text-aidest-muted mt-6 text-lg leading-9">
                                        {content}
                                    </p>
                                </section>
                            );
                        })}

                        <div className="border-aidest-blue/15 bg-aidest-surface-blue rounded-[2rem] border p-6 sm:p-8">
                            <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                Important note
                            </p>

                            <p className="text-aidest-muted mt-4 leading-8">
                                This case study illustrates the type of assignment Aidest is
                                positioned to undertake. Client identities, verified outcomes, and
                                completed-project evidence should be added only after approval and
                                subject to confidentiality requirements.
                            </p>
                        </div>
                    </article>
                </Container>
            </section>

            {relatedCaseStudies.length > 0 && (
                <section className="section-padding bg-aidest-surface">
                    <Container size="wide">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                            <div className="max-w-3xl">
                                <span className="eyebrow">Related case studies</span>

                                <h2 className="font-display text-aidest-navy mt-5 text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl">
                                    Explore more areas where Aidest can create organisational value.
                                </h2>
                            </div>

                            <Link
                                to="/impact"
                                className="group text-aidest-blue hover:text-aidest-green inline-flex items-center gap-2 font-extrabold transition"
                            >
                                View all case studies
                                <HiArrowRight
                                    className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Link>
                        </div>

                        <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                            {relatedCaseStudies.map((item) => (
                                <CaseStudyCard key={item.slug} caseStudy={item} />
                            ))}
                        </div>
                    </Container>
                </section>
            )}
        </>
    );
}
