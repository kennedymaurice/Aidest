import { HiArrowRight } from "react-icons/hi2";
import { Link } from "react-router";

import type { Insight } from "@/types/insight";
import { formatDate } from "@/utils/formatDate";

interface InsightCardProps {
    insight: Insight;
}

export function InsightCard({ insight }: InsightCardProps) {
    return (
        <article className="group surface-card flex h-full flex-col p-6 sm:p-8">
            <div className="text-aidest-blue flex items-center gap-3 text-xs font-extrabold tracking-[0.12em] uppercase">
                <span>{insight.category}</span>
                <span aria-hidden="true">•</span>
                <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time>
            </div>
            <h3 className="text-aidest-navy mt-5 font-display text-2xl font-extrabold">
                {insight.title}
            </h3>
            <p className="text-aidest-muted mt-4 flex-1 leading-7">{insight.excerpt}</p>
            <Link
                to={`/insights/${insight.slug}`}
                className="text-aidest-blue mt-7 inline-flex items-center gap-2 font-bold"
            >
                Read insight
                <HiArrowRight
                    className="size-5 transition group-hover:translate-x-1"
                    aria-hidden="true"
                />
            </Link>
        </article>
    );
}
