import { HiChevronDown } from "react-icons/hi2";
import { NavLink } from "react-router";

import { navigation } from "@/data/navigation";
import { cn } from "@/utils/cn";

export function DesktopNavigation() {
    return (
        <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-0.5 xl:flex"
        >
            {navigation.map((item) => (
                <div key={item.href} className="group relative">
                    <NavLink
                        to={item.href}
                        end={item.href === "/"}
                        className={({ isActive }) =>
                            cn(
                                "relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5",
                                "text-[0.82rem] font-extrabold tracking-[-0.01em]",
                                "transition-all duration-300",
                                isActive
                                    ? "bg-aidest-surface-blue text-aidest-blue"
                                    : "text-aidest-ink hover:bg-aidest-surface hover:text-aidest-blue",
                            )
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <span>{item.label}</span>

                                {item.children && (
                                    <HiChevronDown
                                        className="size-3.5 transition-transform duration-300 group-hover:rotate-180"
                                        aria-hidden="true"
                                    />
                                )}

                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "absolute right-4 bottom-1.5 left-4 h-0.5 rounded-full",
                                        "origin-center bg-gradient-to-r",
                                        "from-aidest-green to-aidest-blue",
                                        "transition-transform duration-300",
                                        isActive
                                            ? "scale-x-100"
                                            : "scale-x-0 group-hover:scale-x-100",
                                    )}
                                />
                            </>
                        )}
                    </NavLink>

                    {item.children && (
                        <div
                            className={cn(
                                "invisible absolute top-full left-1/2 z-50 w-[22rem]",
                                "-translate-x-1/2 translate-y-3 pt-4 opacity-0",
                                "transition-all duration-250",
                                "group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
                                "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100",
                            )}
                        >
                            <div className="border-aidest-border shadow-lift overflow-hidden rounded-[1.75rem] border bg-white p-2.5">
                                <div className="bg-aidest-surface rounded-[1.35rem] px-4 py-4">
                                    <p className="text-aidest-green text-[0.65rem] font-extrabold tracking-[0.15em] uppercase">
                                        {item.label}
                                    </p>

                                    <p className="text-aidest-muted mt-1.5 text-sm leading-6">
                                        Explore Aidest’s multidisciplinary consulting capabilities.
                                    </p>
                                </div>

                                <div className="mt-2 space-y-1">
                                    {item.children.map((child) => (
                                        <NavLink
                                            key={child.href}
                                            to={child.href}
                                            className={({ isActive }) =>
                                                cn(
                                                    "group/item flex items-center justify-between gap-4",
                                                    "rounded-2xl px-4 py-3.5",
                                                    "text-sm font-bold transition duration-300",
                                                    isActive
                                                        ? "bg-aidest-navy text-white"
                                                        : "text-aidest-ink hover:bg-aidest-surface-blue hover:text-aidest-blue",
                                                )
                                            }
                                        >
                                            <span>{child.label}</span>

                                            <span
                                                className={cn(
                                                    "size-1.5 rounded-full",
                                                    "from-aidest-green to-aidest-blue bg-gradient-to-br",
                                                    "opacity-60 transition",
                                                    "group-hover/item:scale-125 group-hover/item:opacity-100",
                                                )}
                                            />
                                        </NavLink>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </nav>
    );
}
