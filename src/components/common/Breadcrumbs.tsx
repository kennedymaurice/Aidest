import { HiChevronRight, HiHome } from "react-icons/hi2";
import { Link } from "react-router";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    inverted?: boolean;
}

export function Breadcrumbs({ items, inverted = false }: BreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumb">
            <ol
                className={
                    inverted
                        ? "flex flex-wrap items-center gap-2 text-sm text-white/65"
                        : "flex flex-wrap items-center gap-2 text-sm text-aidest-muted"
                }
            >
                <li>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 transition hover:text-aidest-lime"
                    >
                        <HiHome className="size-4" aria-hidden="true" />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>
                {items.map((item) => (
                    <li key={`${item.label}-${item.href ?? "current"}`} className="flex items-center gap-2">
                        <HiChevronRight className="size-4 opacity-50" aria-hidden="true" />
                        {item.href ? (
                            <Link
                                to={item.href}
                                className="transition hover:text-aidest-lime"
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span aria-current="page" className={inverted ? "text-white" : "text-aidest-ink"}>
                                {item.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
