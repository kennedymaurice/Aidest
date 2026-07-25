import { InsightCard } from "@/components/cards/InsightCard";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { SectionHeader } from "@/components/common/SectionHeader";
import { insights } from "@/data/insights";

export function InsightsSection() {
    return (
        <section className="section-padding">
            <Container>
                <SectionHeader
                    eyebrow="Insights"
                    title="Ideas, guidance, and sector perspectives from Aidest."
                    description="Local TypeScript content can power this section until a publishing backend is introduced."
                />
                {insights.length > 0 ? (
                    <div className="mt-12 grid gap-6 lg:grid-cols-3">
                        {insights.slice(0, 3).map((insight) => (
                            <InsightCard key={insight.slug} insight={insight} />
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        className="mt-12"
                        title="Insights are being prepared"
                        description="Article cards and routes are ready for approved thought-leadership content."
                    />
                )}
            </Container>
        </section>
    );
}
