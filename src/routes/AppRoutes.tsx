import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

import { WebsiteLayout } from "@/layouts/WebsiteLayout";

const AboutPage = lazy(() => import("@/pages/AboutPage"));
const CareersPage = lazy(() => import("@/pages/CareersPage"));
const CaseStudyPage = lazy(() => import("@/pages/CaseStudyPage"));
const ConsultationPage = lazy(() => import("@/pages/ConsultationPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const HomePage = lazy(() => import("@/pages/HomePage"));
const ImpactPage = lazy(() => import("@/pages/ImpactPage"));
const IndustriesPage = lazy(() => import("@/pages/IndustriesPage"));
const IndustryDetailsPage = lazy(() => import("@/pages/IndustryDetailsPage"));
const InsightDetailsPage = lazy(() => import("@/pages/InsightDetailsPage"));
const InsightsPage = lazy(() => import("@/pages/InsightsPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const PrivacyPage = lazy(() => import("@/pages/PrivacyPage"));
const ServiceDetailsPage = lazy(() => import("@/pages/ServiceDetailsPage"));
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const TeamPage = lazy(() => import("@/pages/TeamPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));

function PageLoader() {
    return (
        <div className="bg-aidest-surface grid min-h-[55vh] place-items-center">
            <div className="text-aidest-blue flex items-center gap-3 text-sm font-bold">
                <span className="bg-aidest-lime size-3 animate-pulse rounded-full" />
                Loading Aidest
            </div>
        </div>
    );
}

export function AppRoutes() {
    return (
        <Suspense fallback={<PageLoader />}>
            <Routes>
                <Route element={<WebsiteLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="about" element={<AboutPage />} />
                    <Route path="services" element={<ServicesPage />} />
                    <Route path="services/:slug" element={<ServiceDetailsPage />} />
                    <Route path="industries" element={<IndustriesPage />} />
                    <Route path="industries/:slug" element={<IndustryDetailsPage />} />
                    <Route path="impact" element={<ImpactPage />} />
                    <Route path="impact/:slug" element={<CaseStudyPage />} />
                    <Route path="insights" element={<InsightsPage />} />
                    <Route path="insights/:slug" element={<InsightDetailsPage />} />
                    <Route path="team" element={<TeamPage />} />
                    <Route path="careers" element={<CareersPage />} />
                    <Route path="contact" element={<ContactPage />} />
                    <Route path="consultation" element={<ConsultationPage />} />
                    <Route path="privacy-policy" element={<PrivacyPage />} />
                    <Route path="terms-of-use" element={<TermsPage />} />
                    <Route path="404" element={<NotFoundPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </Suspense>
    );
}
