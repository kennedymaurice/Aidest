import { motion } from "motion/react";
import {
    HiArrowRight,
    HiArrowUpRight,
    HiCheckCircle,
    HiOutlineGlobeAmericas,
} from "react-icons/hi2";
import { Link } from "react-router";

import { buttonStyles } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { cn } from "@/utils/cn";

const capabilities = [
    "Project & programme management",
    "Procurement & supply-chain advisory",
    "Digital transformation",
    "Healthcare systems advisory",
];

const sectors = [
    "Public institutions",
    "Development organisations",
    "Healthcare organisations",
    "Private enterprises",
];

const easing = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
    return (
        <section className="bg-aidest-navy relative isolate overflow-hidden">
            {/* Animated background image */}
            <motion.div
                aria-hidden="true"
                className="absolute inset-0 -z-30"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{
                    duration: 2.2,
                    ease: easing,
                }}
            >
                <motion.img
                    src="/aidest-hero.webp"
                    alt=""
                    className="size-full object-cover object-center"
                    initial={{
                        scale: 1,
                        x: 0,
                        y: 0,
                    }}
                    animate={{
                        scale: [1, 1.055, 1.02],
                        x: [0, -12, 0],
                        y: [0, -6, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Number.POSITIVE_INFINITY,
                        repeatType: "mirror",
                        ease: "easeInOut",
                    }}
                />
            </motion.div>

            {/* Dark image treatment */}
            <div aria-hidden="true" className="bg-aidest-navy/70 absolute inset-0 -z-20" />

            <div
                aria-hidden="true"
                className={cn(
                    "absolute inset-0 -z-20",
                    "bg-[linear-gradient(90deg,rgba(3,48,92,0.98)_0%,rgba(3,48,92,0.91)_38%,rgba(3,48,92,0.63)_68%,rgba(3,48,92,0.42)_100%)]",
                    "max-lg:bg-[linear-gradient(180deg,rgba(3,48,92,0.96)_0%,rgba(3,48,92,0.88)_52%,rgba(3,48,92,0.78)_100%)]",
                )}
            />

            {/* Brand-colour overlays */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_14%_18%,rgba(2,113,181,0.32),transparent_32%)]"
            />

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_82%_16%,rgba(100,180,51,0.22),transparent_26%)]"
            />

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_76%_84%,rgba(25,99,91,0.28),transparent_30%)]"
            />

            {/* Subtle grid */}
            <div aria-hidden="true" className="bg-aidest-grid absolute inset-0 -z-10 opacity-35" />

            {/* Decorative animated glow */}
            <motion.div
                aria-hidden="true"
                className="bg-aidest-lime/15 absolute -top-32 -right-28 -z-10 size-[28rem] rounded-full blur-[110px]"
                animate={{
                    x: [0, -28, 0],
                    y: [0, 22, 0],
                    scale: [1, 1.12, 1],
                }}
                transition={{
                    duration: 14,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                aria-hidden="true"
                className="bg-aidest-blue/20 absolute bottom-[-11rem] left-[24%] -z-10 size-[30rem] rounded-full blur-[130px]"
                animate={{
                    x: [0, 36, 0],
                    scale: [1, 1.08, 1],
                }}
                transition={{
                    duration: 17,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
            />

            <Container className="relative flex items-center py-6 sm:py-8 lg:py-12 xl:py-16">
                <div className="grid w-full items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(330px,0.65fr)] xl:gap-20">
                    {/* Main copy */}
                    <motion.div
                        className="max-w-5xl"
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.85,
                            ease: easing,
                        }}
                    >
                        <motion.div
                            className="shadow-soft inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-2 text-[0.68rem] font-extrabold tracking-[0.15em] text-white uppercase backdrop-blur-md sm:px-4 sm:text-xs"
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                delay: 0.1,
                                duration: 0.7,
                                ease: easing,
                            }}
                        >
                            <span className="bg-aidest-lime text-aidest-navy grid size-7 shrink-0 place-items-center rounded-full">
                                <HiOutlineGlobeAmericas className="size-4" aria-hidden="true" />
                            </span>

                            <span className="truncate sm:whitespace-normal">
                                Solutions that drive sustainable impact
                            </span>
                        </motion.div>

                        <motion.h1
                            className="font-display mt-7 max-w-[20ch] text-[2.7rem] leading-[0.98] font-extrabold tracking-[-0.065em] text-balance text-white sm:text-5xl lg:text-[4.5rem] xl:text-[5.3rem]"
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.18,
                                duration: 0.8,
                                ease: easing,
                            }}
                        >
                            Building stronger{" "}
                            <span className="relative inline-block">
                                organisations
                                <motion.span
                                    aria-hidden="true"
                                    className="from-aidest-lime via-aidest-green to-aidest-blue absolute right-0 -bottom-1 left-0 h-[3px] origin-left rounded-full bg-gradient-to-r sm:-bottom-2"
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{
                                        delay: 0.85,
                                        duration: 0.9,
                                        ease: easing,
                                    }}
                                />
                            </span>{" "}
                            across Africa.
                        </motion.h1>

                        <motion.p
                            className="mt-7 max-w-3xl text-base leading-8 text-pretty text-white/72 sm:text-lg lg:text-xl lg:leading-9"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.3,
                                duration: 0.75,
                                ease: easing,
                            }}
                        >
                            Aidest delivers multidisciplinary consulting solutions that help
                            institutions improve project delivery, strengthen systems, modernise
                            operations, and create measurable, sustainable outcomes.
                        </motion.p>

                        <motion.div
                            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.42,
                                duration: 0.75,
                                ease: easing,
                            }}
                        >
                            <Link
                                to="/consultation"
                                className={buttonStyles({
                                    variant: "primary",
                                    size: "lg",
                                    className:
                                        "group min-h-14 w-full justify-between px-5 sm:w-auto sm:justify-center sm:px-7",
                                })}
                            >
                                <span>Request a Consultation</span>

                                <span className="bg-aidest-navy/10 group-hover:bg-aidest-navy/15 grid size-8 place-items-center rounded-full transition duration-300">
                                    <HiArrowUpRight
                                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        aria-hidden="true"
                                    />
                                </span>
                            </Link>

                            <Link
                                to="/services"
                                className={buttonStyles({
                                    variant: "light",
                                    size: "lg",
                                    className:
                                        "group hover:text-aidest-navy min-h-14 w-full border border-white/20 bg-white/10 text-white shadow-none backdrop-blur-md hover:border-white/30 hover:bg-white sm:w-auto",
                                })}
                            >
                                <span>Explore Our Services</span>

                                <HiArrowRight
                                    className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </Link>
                        </motion.div>

                        <motion.div
                            className="mt-10 grid max-w-3xl grid-cols-2 gap-x-5 gap-y-4 border-t border-white/15 pt-7 sm:grid-cols-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                                delay: 0.58,
                                duration: 0.8,
                            }}
                        >
                            {sectors.map((sector) => (
                                <div key={sector} className="flex items-start gap-2.5">
                                    <span className="bg-aidest-lime mt-1.5 size-1.5 shrink-0 rounded-full" />

                                    <span className="text-xs leading-5 font-semibold text-white/60 sm:text-sm">
                                        {sector}
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Premium capability panel */}
                    <motion.div
                        className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none"
                        initial={{ opacity: 0, x: 34, scale: 0.97 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                            delay: 0.2,
                            duration: 0.9,
                            ease: easing,
                        }}
                    >
                        <div
                            aria-hidden="true"
                            className="from-aidest-lime/16 to-aidest-blue/20 absolute -inset-5 rounded-[2.8rem] bg-gradient-to-br via-transparent blur-2xl"
                        />

                        <div className="shadow-lift relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.09] p-2.5 backdrop-blur-xl sm:rounded-[2.5rem] sm:p-3">
                            <div
                                aria-hidden="true"
                                className="via-aidest-lime absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
                            />

                            <div className="relative overflow-hidden rounded-[1.55rem] bg-white p-6 sm:rounded-[2rem] sm:p-8 lg:p-7 xl:p-9">
                                <div
                                    aria-hidden="true"
                                    className="bg-aidest-surface-blue absolute -top-16 -right-14 size-44 rounded-full blur-2xl"
                                />

                                <div className="relative">
                                    <div className="flex items-center justify-between gap-4">
                                        <p className="text-aidest-blue text-xs font-extrabold tracking-[0.16em] uppercase">
                                            Multidisciplinary advisory
                                        </p>

                                        <span className="bg-aidest-navy text-aidest-lime shadow-soft grid size-10 shrink-0 place-items-center rounded-2xl text-sm font-extrabold">
                                            04
                                        </span>
                                    </div>

                                    <h2 className="font-display text-aidest-navy mt-5 text-2xl leading-tight font-extrabold tracking-[-0.04em] text-balance sm:text-3xl">
                                        One strategic partner. Four connected capabilities.
                                    </h2>

                                    <p className="text-aidest-muted mt-4 text-sm leading-7 sm:text-base">
                                        Integrated expertise for organisations facing interconnected
                                        delivery, operational, digital, and sector challenges.
                                    </p>

                                    <ul className="mt-7 space-y-3">
                                        {capabilities.map((capability, index) => (
                                            <motion.li
                                                key={capability}
                                                className="group border-aidest-border bg-aidest-surface/70 hover:border-aidest-blue/25 hover:bg-aidest-surface-blue flex items-center gap-3 rounded-2xl border px-4 py-3.5 transition duration-300"
                                                initial={{ opacity: 0, x: 15 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{
                                                    delay: 0.55 + index * 0.09,
                                                    duration: 0.55,
                                                    ease: easing,
                                                }}
                                            >
                                                <span className="bg-aidest-surface-green text-aidest-green group-hover:bg-aidest-green grid size-8 shrink-0 place-items-center rounded-xl transition duration-300 group-hover:text-white">
                                                    <HiCheckCircle
                                                        className="size-5"
                                                        aria-hidden="true"
                                                    />
                                                </span>

                                                <span className="text-aidest-ink text-sm font-bold sm:text-[0.95rem]">
                                                    {capability}
                                                </span>
                                            </motion.li>
                                        ))}
                                    </ul>

                                    <Link
                                        to="/services"
                                        className="group text-aidest-blue hover:text-aidest-green mt-7 inline-flex items-center gap-3 text-sm font-extrabold transition"
                                    >
                                        View all consulting capabilities
                                        <span className="bg-aidest-surface-blue group-hover:bg-aidest-surface-green grid size-8 place-items-center rounded-full transition">
                                            <HiArrowRight
                                                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Floating detail card */}
                        <motion.div
                            className="bg-aidest-navy/90 shadow-card absolute -bottom-7 left-5 hidden max-w-[15rem] rounded-2xl border border-white/15 p-4 text-white backdrop-blur-xl sm:block lg:-left-8"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{
                                opacity: 1,
                                y: [0, -7, 0],
                            }}
                            transition={{
                                opacity: {
                                    delay: 0.95,
                                    duration: 0.6,
                                },
                                y: {
                                    delay: 1.5,
                                    duration: 4.5,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: "easeInOut",
                                },
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <span className="bg-aidest-lime text-aidest-navy grid size-10 shrink-0 place-items-center rounded-xl">
                                    <HiOutlineGlobeAmericas className="size-5" aria-hidden="true" />
                                </span>

                                <p className="text-xs leading-5 font-semibold text-white/72">
                                    Context-aware advisory for organisations operating across
                                    Africa.
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </Container>

            {/* Bottom fade into following section */}
            <div
                aria-hidden="true"
                className="from-aidest-navy/35 pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t to-transparent"
            />

            {/* Scroll indicator */}
            <motion.div
                aria-hidden="true"
                className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/45 lg:flex"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
            >
                <span className="text-[0.6rem] font-extrabold tracking-[0.18em] uppercase">
                    Discover
                </span>

                <span className="flex h-8 w-5 justify-center rounded-full border border-white/25 pt-1.5">
                    <motion.span
                        className="bg-aidest-lime size-1 rounded-full"
                        animate={{ y: [0, 12, 0], opacity: [1, 0.35, 1] }}
                        transition={{
                            duration: 1.8,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                        }}
                    />
                </span>
            </motion.div>
        </section>
    );
}
