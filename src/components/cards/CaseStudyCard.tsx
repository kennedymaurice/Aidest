import { HiArrowUpRight, HiOutlineMapPin } from "react-icons/hi2";
import { Link } from "react-router";

import type { CaseStudy } from "@/types/caseStudy";

interface CaseStudyCardProps {
    caseStudy: CaseStudy;
}

export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
    return (
        <article className="group border-aidest-border shadow-soft hover:border-aidest-blue/25 hover:shadow-card flex h-full flex-col overflow-hidden rounded-[2rem] border bg-white transition duration-500 hover:-translate-y-2">
            <Link
                to={`/impact/${caseStudy.slug}`}
                className="bg-aidest-surface-alt relative block aspect-[16/10] overflow-hidden"
                aria-label={`Read ${caseStudy.title}`}
            >
                {caseStudy.image ? (
                    <img
                        src={caseStudy.image}
                        alt={caseStudy.title}
                        loading="lazy"
                        className="ease-aidest size-full object-cover transition duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="bg-aidest-gradient grid size-full place-items-center text-white">
                        <span className="font-display text-xl font-extrabold">
                            Aidest Case Study
                        </span>
                    </div>
                )}

                <div className="from-aidest-navy/65 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />

                <span className="bg-aidest-navy/80 absolute top-4 left-4 rounded-full border border-white/20 px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.12em] text-white uppercase backdrop-blur-md">
                    {caseStudy.sector}
                </span>

                <span className="text-aidest-navy shadow-soft group-hover:bg-aidest-lime absolute right-4 bottom-4 grid size-10 place-items-center rounded-full bg-white transition duration-300">
                    <HiArrowUpRight
                        className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                    />
                </span>
            </Link>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="text-aidest-muted flex items-center gap-2 text-xs font-bold">
                    <HiOutlineMapPin className="text-aidest-green size-4" aria-hidden="true" />
                    <span>{caseStudy.location}</span>
                </div>

                <h3 className="font-display text-aidest-navy mt-4 text-2xl font-extrabold tracking-[-0.03em] text-balance">
                    {caseStudy.title}
                </h3>

                <p className="text-aidest-muted mt-4 line-clamp-4 flex-1 text-sm leading-7">
                    {caseStudy.summary}
                </p>

                <Link
                    to={`/impact/${caseStudy.slug}`}
                    className="text-aidest-blue hover:text-aidest-green mt-6 inline-flex items-center gap-2 text-sm font-extrabold transition"
                >
                    Read case study
                    <HiArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
            </div>
        </article>
    );
}
