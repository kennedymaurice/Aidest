import { AnimatePresence, motion } from "motion/react";
import {
    HiArrowUpRight,
    HiChevronRight,
    HiOutlineEnvelope,
    HiOutlineMapPin,
    HiXMark,
} from "react-icons/hi2";
import { NavLink } from "react-router";

import { Logo } from "@/components/common/Logo";
import { navigation } from "@/data/navigation";
import { cn } from "@/utils/cn";

interface MobileNavigationProps {
    open: boolean;
    onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.button
                        type="button"
                        aria-label="Close navigation"
                        className="bg-aidest-navy/70 fixed inset-0 z-50 backdrop-blur-sm xl:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={onClose}
                    />

                    <motion.aside
                        id="mobile-navigation"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile navigation"
                        className={cn(
                            "fixed top-0 right-0 z-[60] flex h-dvh w-full max-w-md flex-col overflow-hidden",
                            "border-aidest-border shadow-lift border-l bg-white xl:hidden",
                        )}
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{
                            duration: 0.38,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="border-aidest-border relative border-b bg-white px-5 pt-5 pb-4">
                            <div
                                aria-hidden="true"
                                className="from-aidest-green via-aidest-blue to-aidest-teal absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                            />

                            <div className="flex items-center justify-between gap-4">
                                <Logo imageClassName="w-[190px] max-w-[68vw] sm:w-[210px]" />

                                <button
                                    type="button"
                                    aria-label="Close menu"
                                    onClick={onClose}
                                    className={cn(
                                        "group grid size-11 shrink-0 place-items-center rounded-full",
                                        "border-aidest-border bg-aidest-surface border",
                                        "text-aidest-navy shadow-sm transition-all duration-300",
                                        "hover:border-aidest-blue/30 hover:bg-aidest-surface-blue",
                                        "hover:text-aidest-blue",
                                    )}
                                >
                                    <HiXMark
                                        className="size-6 transition-transform duration-300 group-hover:rotate-90"
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>

                            <p className="text-aidest-muted mt-4 max-w-sm text-sm leading-6">
                                Multidisciplinary consulting for stronger projects, systems, and
                                organisations.
                            </p>
                        </div>

                        <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-6">
                            <nav aria-label="Mobile navigation">
                                <div className="space-y-2">
                                    {navigation.map((item) => (
                                        <div key={item.href}>
                                            <NavLink
                                                to={item.href}
                                                end={item.href === "/"}
                                                onClick={onClose}
                                                className={({ isActive }) =>
                                                    cn(
                                                        "group flex min-h-12 items-center justify-between gap-4",
                                                        "rounded-2xl px-4 py-3",
                                                        "text-[0.95rem] font-extrabold transition-all duration-300",
                                                        isActive
                                                            ? "bg-aidest-navy shadow-soft text-white"
                                                            : "text-aidest-ink hover:bg-aidest-surface-blue hover:text-aidest-blue",
                                                    )
                                                }
                                            >
                                                {({ isActive }) => (
                                                    <>
                                                        <span>{item.label}</span>

                                                        <span
                                                            className={cn(
                                                                "grid size-7 place-items-center rounded-full transition",
                                                                isActive
                                                                    ? "bg-white/10 text-white"
                                                                    : "bg-aidest-surface text-aidest-blue group-hover:bg-white",
                                                            )}
                                                        >
                                                            <HiChevronRight
                                                                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                                                                aria-hidden="true"
                                                            />
                                                        </span>
                                                    </>
                                                )}
                                            </NavLink>

                                            {item.children && (
                                                <div className="border-aidest-border relative mt-2 ml-5 space-y-1.5 border-l pl-4">
                                                    {item.children.map((child) => (
                                                        <NavLink
                                                            key={child.href}
                                                            to={child.href}
                                                            onClick={onClose}
                                                            className={({ isActive }) =>
                                                                cn(
                                                                    "group flex items-center gap-3 rounded-xl px-3 py-2.5",
                                                                    "text-sm font-semibold transition-all duration-300",
                                                                    isActive
                                                                        ? "bg-aidest-surface-blue text-aidest-blue"
                                                                        : "text-aidest-muted hover:bg-aidest-surface hover:text-aidest-blue",
                                                                )
                                                            }
                                                        >
                                                            {({ isActive }) => (
                                                                <>
                                                                    <span
                                                                        className={cn(
                                                                            "size-1.5 shrink-0 rounded-full transition",
                                                                            isActive
                                                                                ? "bg-aidest-green"
                                                                                : "bg-aidest-border group-hover:bg-aidest-blue",
                                                                        )}
                                                                    />
                                                                    <span>{child.label}</span>
                                                                </>
                                                            )}
                                                        </NavLink>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </nav>

                            <div className="bg-aidest-surface-blue mt-8 rounded-3xl p-5">
                                <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                    Work with Aidest
                                </p>

                                <h2 className="font-display text-aidest-navy mt-3 text-xl font-extrabold">
                                    Discuss your organisation’s next priority.
                                </h2>

                                <p className="text-aidest-muted mt-3 text-sm leading-6">
                                    Share your project, systems challenge, or advisory requirement.
                                </p>

                                <NavLink
                                    to="/consultation"
                                    onClick={onClose}
                                    className={cn(
                                        "group mt-5 flex min-h-13 items-center justify-between gap-3",
                                        "bg-aidest-navy rounded-full px-5",
                                        "shadow-soft text-sm font-extrabold text-white",
                                        "transition-all duration-300",
                                        "hover:bg-aidest-blue hover:shadow-card hover:-translate-y-0.5",
                                    )}
                                >
                                    <span>Request a Consultation</span>

                                    <span className="grid size-8 place-items-center rounded-full bg-white/10 transition group-hover:bg-white/20">
                                        <HiArrowUpRight
                                            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                </NavLink>
                            </div>
                        </div>

                        <div className="border-aidest-border bg-aidest-surface border-t px-5 py-4">
                            <div className="text-aidest-muted flex flex-col gap-3 text-xs font-semibold">
                                <span className="flex items-center gap-2">
                                    <HiOutlineMapPin
                                        className="text-aidest-green size-4 shrink-0"
                                        aria-hidden="true"
                                    />
                                    Kenya · Serving organisations across Africa
                                </span>

                                <a
                                    href="mailto:info@aidestconsulting.co.ke"
                                    className="hover:text-aidest-blue flex items-center gap-2 transition"
                                >
                                    <HiOutlineEnvelope
                                        className="text-aidest-green size-4 shrink-0"
                                        aria-hidden="true"
                                    />
                                    info@aidestconsulting.co.ke
                                </a>
                            </div>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
