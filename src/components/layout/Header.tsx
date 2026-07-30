import { useEffect, useState } from "react";
import { HiArrowUpRight, HiBars3, HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";
import { Link } from "react-router";

import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { DesktopNavigation } from "@/components/layout/DesktopNavigation";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { cn } from "@/utils/cn";

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const scrollY = useScrollPosition();
    const elevated = scrollY > 20;

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    return (
        <>
            <header
                className={cn(
                    "sticky top-0 z-40 w-full transition-all duration-300",
                    elevated ? "shadow-header bg-white/95 backdrop-blur-xl" : "bg-white",
                )}
            >
                <div
                    className={cn(
                        "bg-aidest-navy hidden overflow-hidden text-white transition-all duration-300 lg:block",
                        elevated ? "max-h-0 opacity-0" : "max-h-12 opacity-100",
                    )}
                >
                    <Container className="flex min-h-10 items-center justify-between gap-8">
                        <p className="text-[0.68rem] font-bold tracking-[0.12em] text-white/72 uppercase">
                            Solutions that drive sustainable impact
                        </p>

                        <div className="flex items-center gap-6 text-xs font-semibold text-white/72">
                            <span className="inline-flex items-center gap-2">
                                <HiOutlineMapPin
                                    className="text-aidest-lime size-4"
                                    aria-hidden="true"
                                />
                                Kenya · Serving organisations across Africa
                            </span>

                            <a
                                href="mailto:info@aidestconsulting.co.ke"
                                className="inline-flex items-center gap-2 transition hover:text-white"
                            >
                                <HiOutlineEnvelope
                                    className="text-aidest-lime size-4"
                                    aria-hidden="true"
                                />
                                info@aidestconsulting.co.ke
                            </a>
                        </div>
                    </Container>
                </div>

                <div className="border-aidest-border/75 relative border-b">
                    <Container
                        className={cn(
                            "flex items-center justify-between gap-5 transition-all duration-300",
                            elevated ? "min-h-[4.75rem]" : "min-h-[5.5rem]",
                        )}
                    >
                        <Logo
                            className="relative z-10"
                            imageClassName={cn(
                                "transition-all duration-300",
                                elevated
                                    ? "w-[176px] sm:w-[190px] lg:w-[204px]"
                                    : "w-[184px] sm:w-[210px] lg:w-[226px]",
                            )}
                        />

                        <div className="hidden min-w-0 flex-1 justify-center xl:flex">
                            <DesktopNavigation />
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                            <Link
                                to="/consultation"
                                className={cn(
                                    "group hidden min-h-12 items-center justify-center gap-2",
                                    "bg-aidest-navy rounded-full px-5",
                                    "text-sm font-extrabold text-white",
                                    "shadow-soft transition-all duration-300",
                                    "hover:bg-aidest-blue hover:shadow-card hover:-translate-y-0.5",
                                    "focus-visible:outline-aidest-blue/35 focus-visible:outline-3",
                                    "sm:inline-flex",
                                )}
                            >
                                <span>Request Consultation</span>

                                <span className="grid size-7 place-items-center rounded-full bg-white/10 transition duration-300 group-hover:bg-white/20">
                                    <HiArrowUpRight
                                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        aria-hidden="true"
                                    />
                                </span>
                            </Link>

                            <button
                                type="button"
                                aria-label="Open navigation menu"
                                aria-expanded={mobileOpen}
                                aria-controls="mobile-navigation"
                                onClick={() => setMobileOpen(true)}
                                className={cn(
                                    "group grid size-11 place-items-center rounded-full xl:hidden",
                                    "border-aidest-border bg-aidest-surface border",
                                    "text-aidest-navy shadow-sm",
                                    "transition-all duration-300",
                                    "hover:border-aidest-blue/30 hover:bg-aidest-surface-blue",
                                    "hover:text-aidest-blue",
                                )}
                            >
                                <HiBars3
                                    className="size-6 transition-transform duration-300 group-hover:scale-105"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>
                    </Container>

                    <div
                        aria-hidden="true"
                        className={cn(
                            "absolute inset-x-0 bottom-0 h-[2px]",
                            "origin-left bg-gradient-to-r",
                            "from-aidest-green via-aidest-blue to-aidest-teal",
                            "transition-transform duration-500",
                            elevated ? "scale-x-100" : "scale-x-0",
                        )}
                    />
                </div>
            </header>

            <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
        </>
    );
}
