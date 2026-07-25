import { InsightCard } from "@/components/cards/InsightCard";
import { Container } from "@/components/common/Container";
import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { insights } from "@/data/insights";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function InsightsPage() {
    useDocumentTitle("Insights");

    return (
        <>
            <PageHeader
                eyebrow="Insights"
                title="Practical perspectives for stronger projects, systems, and institutions."
                description="A future home for Aidest articles, reports, guides, and publications."
                breadcrumbs={[{ label: "Insights" }]}
            />
            <Container className="section-padding">
                {insights.length > 0 ? (
                    <div className="grid gap-6 lg:grid-cols-3">
                        {insights.map((insight) => (
                            <InsightCard key={insight.slug} insight={insight} />
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        title="Insights are being prepared"
                        description="The publishing UI and article routes are ready for approved content."
                    />
                )}
            </Container>
        </>
    );
}
