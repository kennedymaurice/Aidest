import { Navigate, useParams } from "react-router";

import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { insights } from "@/data/insights";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function InsightDetailsPage() {
    const { slug } = useParams();
    const insight = insights.find((item) => item.slug === slug);

    useDocumentTitle(insight?.title ?? "Insight");

    if (!insight) {
        return <Navigate to="/404" replace />;
    }

    return (
        <>
            <PageHeader
                eyebrow={insight.category}
                title={insight.title}
                description={insight.excerpt}
                breadcrumbs={[
                    { label: "Insights", href: "/insights" },
                    { label: insight.title },
                ]}
            />
            <Container size="narrow" className="section-padding space-y-6">
                {insight.content.map((paragraph, index) => (
                    <p key={index} className="text-aidest-muted text-lg leading-9">
                        {paragraph}
                    </p>
                ))}
            </Container>
        </>
    );
}
