import { HiArrowRight, HiOutlineBriefcase, HiOutlineUserGroup } from "react-icons/hi2";
import { Link } from "react-router";

import { TeamCard } from "@/components/cards/TeamCard";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { team } from "@/data/team";

interface TeamSectionProps {
    compact?: boolean;
}

export function TeamSection({ compact = false }: TeamSectionProps) {
    const leadConsultant = team[0];

    if (!leadConsultant) {
        return null;
    }

    return (
        <section className="section-padding bg-slate-100">
            <Container size="wide">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeader
                        eyebrow="Leadership"
                        title="Founder-led consulting supported by assignment-specific expertise."
                        description="Aidest is led by Ochieng Omondi and draws together the specialist capabilities required by each client's sector, challenge and assignment."
                    />

                    {!compact && (
                        <Link
                            to="/team"
                            className="group text-aidest-blue hover:text-aidest-green inline-flex shrink-0 items-center gap-3 font-extrabold transition"
                        >
                            Meet our leadership
                            <span className="bg-aidest-surface-blue group-hover:bg-aidest-surface-green grid size-9 place-items-center rounded-full transition">
                                <HiArrowRight
                                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                />
                            </span>
                        </Link>
                    )}
                </div>

                <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.55fr)]">
                    <TeamCard member={leadConsultant} featured />

                    <aside className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                        <article className="border-aidest-border bg-aidest-surface-blue rounded-[2rem] border p-6 sm:p-8">
                            <span className="text-aidest-blue ring-aidest-border grid size-12 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                                <HiOutlineBriefcase className="size-6" aria-hidden="true" />
                            </span>

                            <h3 className="font-display text-aidest-navy mt-6 text-2xl font-extrabold">
                                Founder-led delivery
                            </h3>

                            <p className="text-aidest-muted mt-4 leading-7">
                                Client engagements receive direct strategic leadership, clear
                                accountability and an approach tailored to the organisation’s actual
                                requirements.
                            </p>
                        </article>

                        <article className="border-aidest-border bg-aidest-navy shadow-soft rounded-[2rem] border p-6 text-white sm:p-8">
                            <span className="text-aidest-lime grid size-12 place-items-center rounded-2xl bg-white/10">
                                <HiOutlineUserGroup className="size-6" aria-hidden="true" />
                            </span>

                            <h3 className="font-display mt-6 text-2xl font-extrabold">
                                Multidisciplinary model
                            </h3>

                            <p className="mt-4 leading-7 text-white/65">
                                Aidest can coordinate relevant specialists, associates and technical
                                contributors according to the scope of each assignment.
                            </p>
                        </article>
                    </aside>
                </div>
            </Container>
        </section>
    );
}
