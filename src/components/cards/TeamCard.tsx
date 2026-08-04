import { FaLinkedinIn } from "react-icons/fa6";
import { HiArrowUpRight, HiCheckBadge, HiOutlineUser } from "react-icons/hi2";

import type { TeamMember } from "@/data/team";
import { cn } from "@/utils/cn";

interface TeamCardProps {
    member: TeamMember;
    featured?: boolean;
}

export function TeamCard({ member, featured = false }: TeamCardProps) {
    const visibleFocusAreas = member.focusAreas?.slice(0, featured ? 6 : 4);

    return (
        <article
            className={cn(
                "group border-aidest-border overflow-hidden rounded-[2rem] border",
                "shadow-soft bg-white transition duration-500",
                "hover:border-aidest-blue/25 hover:shadow-card hover:-translate-y-1",
                featured && "lg:grid lg:grid-cols-[0.72fr_1.28fr]",
            )}
        >
            <div
                className={cn(
                    "bg-aidest-surface-alt relative overflow-hidden",
                    featured ? "min-h-[420px]" : "aspect-[4/5]",
                )}
            >
                {member.image ? (
                    <img
                        src={member.image}
                        alt={`Portrait of ${member.name}`}
                        loading="lazy"
                        className="size-full object-cover object-top transition duration-700 group-hover:scale-[1.025]"
                    />
                ) : (
                    <div className="bg-aidest-gradient grid size-full place-items-center">
                        <HiOutlineUser className="size-20 text-white" aria-hidden="true" />
                    </div>
                )}

                <div className="from-aidest-navy/80 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />

                <div className="absolute right-5 bottom-5 left-5">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <p className="text-aidest-lime text-xs font-extrabold tracking-[0.13em] uppercase">
                                Leadership
                            </p>

                            <h3 className="font-display mt-2 text-2xl font-extrabold text-white">
                                {member.name}
                            </h3>
                        </div>

                        {member.linkedin && (
                            <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${member.name} on LinkedIn`}
                                className="hover:bg-aidest-blue grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition"
                            >
                                <FaLinkedinIn className="size-4" aria-hidden="true" />
                            </a>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-3">
                    <p className="text-aidest-green text-sm font-extrabold tracking-[0.09em] uppercase">
                        {member.role}
                    </p>

                    {member.credentials && (
                        <span className="bg-aidest-surface-blue text-aidest-blue inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold">
                            <HiCheckBadge className="size-4" aria-hidden="true" />

                            {member.credentials}
                        </span>
                    )}
                </div>

                {member.shortBio && (
                    <p className="text-aidest-muted mt-5 text-base leading-8">{member.shortBio}</p>
                )}

                {visibleFocusAreas && visibleFocusAreas.length > 0 && (
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        {visibleFocusAreas.map((area) => (
                            <div
                                key={area}
                                className="text-aidest-ink flex items-start gap-2.5 text-sm leading-6"
                            >
                                <span className="bg-aidest-green mt-2 size-1.5 shrink-0 rounded-full" />

                                <span>{area}</span>
                            </div>
                        ))}
                    </div>
                )}

                {member.linkedin && (
                    <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link text-aidest-blue hover:text-aidest-green mt-8 inline-flex items-center gap-3 font-extrabold transition"
                    >
                        View professional profile
                        <span className="bg-aidest-surface-blue group-hover/link:bg-aidest-surface-green grid size-9 place-items-center rounded-full transition">
                            <HiArrowUpRight
                                className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                aria-hidden="true"
                            />
                        </span>
                    </a>
                )}
            </div>
        </article>
    );
}
