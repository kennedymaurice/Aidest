import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";

interface PageHeaderProps {
    eyebrow?: string;
    title: string;
    description?: string;
    breadcrumbs?: Array<{ label: string; href?: string }>;
}

export function PageHeader({ eyebrow, title, description, breadcrumbs = [] }: PageHeaderProps) {
    return (
        <header className="bg-aidest-glow bg-aidest-grid overflow-hidden">
            <Container className="py-6 sm:py-8 lg:py-12 xl:py-16">
                {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} inverted />}
                <div className="mt-10 max-w-4xl">
                    {eyebrow && (
                        <span className="text-aidest-lime text-xs font-extrabold tracking-[0.18em] uppercase">
                            {eyebrow}
                        </span>
                    )}
                    <h1 className="font-display mt-4 text-2xl font-extrabold tracking-[-0.055em] text-balance text-white sm:text-3xl lg:text-5xl">
                        {title}
                    </h1>
                    {description && (
                        <p className="mt-6 max-w-3xl text-lg leading-8 text-pretty text-white/70 sm:text-xl">
                            {description}
                        </p>
                    )}
                </div>
            </Container>
        </header>
    );
}
