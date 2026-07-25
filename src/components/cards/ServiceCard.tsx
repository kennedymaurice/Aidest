import { HiArrowUpRight, HiCheck } from "react-icons/hi2";
import { Link } from "react-router";

import type { Service } from "@/types/service";
import { cn } from "@/utils/cn";

interface ServiceCardProps {
    service: Service;
    index?: number;
    featured?: boolean;
}

export function ServiceCard({ service, index = 0, featured = false }: ServiceCardProps) {
    const Icon = service.icon;

    return (
        <article
            className={cn(
                "group flex h-full flex-col overflow-hidden rounded-[2rem]",
                "border-aidest-border shadow-soft border bg-white",
                "transition duration-500 hover:-translate-y-2",
                "hover:border-aidest-blue/25 hover:shadow-card",
            )}
        >
            <Link
                to={`/services/${service.slug}`}
                aria-label={`Explore ${service.title}`}
                className={cn(
                    "bg-aidest-surface-alt relative block overflow-hidden",
                    featured ? "aspect-[16/9]" : "aspect-[16/10]",
                )}
            >
                {service.image ? (
                    <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="ease-aidest size-full object-cover transition duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="bg-aidest-gradient grid size-full place-items-center">
                        <Icon className="size-16 text-white" aria-hidden="true" />
                    </div>
                )}

                <div className="from-aidest-navy/80 via-aidest-navy/20 absolute inset-0 bg-gradient-to-t to-transparent" />

                <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="bg-aidest-navy/80 text-aidest-lime shadow-soft grid size-10 place-items-center rounded-2xl border border-white/15 backdrop-blur-md">
                        <Icon className="size-5" aria-hidden="true" />
                    </span>
                </div>

                <span className="font-display absolute bottom-4 left-4 text-sm font-extrabold text-white/75">
                    0{index + 1}
                </span>
            </Link>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                    Consulting service
                </p>

                <h3 className="font-display text-aidest-navy mt-4 text-2xl font-extrabold tracking-[-0.035em] text-balance">
                    {service.title}
                </h3>

                <p className="text-aidest-muted mt-4 text-sm leading-7">{service.summary}</p>

                <ul className="mt-6 space-y-2.5">
                    {service.capabilities.slice(0, 3).map((capability) => (
                        <li
                            key={capability}
                            className="text-aidest-ink flex items-start gap-2.5 text-sm leading-6"
                        >
                            <span className="bg-aidest-surface-green text-aidest-green mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                                <HiCheck className="size-3.5" aria-hidden="true" />
                            </span>

                            <span>{capability}</span>
                        </li>
                    ))}
                </ul>

                <Link
                    to={`/services/${service.slug}`}
                    className="group/link text-aidest-blue hover:text-aidest-green mt-7 inline-flex items-center gap-3 font-extrabold transition"
                >
                    Explore service
                    <span className="bg-aidest-surface-blue group-hover/link:bg-aidest-surface-green grid size-9 place-items-center rounded-full transition">
                        <HiArrowUpRight
                            className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            aria-hidden="true"
                        />
                    </span>
                </Link>
            </div>
        </article>
    );
}
