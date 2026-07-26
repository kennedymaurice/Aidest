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
        <div
            role="status"
            aria-live="polite"
            aria-label="Loading page"
            className="bg-aidest-surface grid min-h-[55vh] place-items-center px-6"
        >
            <div className="flex flex-col items-center text-center">
                <div className="relative grid size-16 place-items-center">
                    <span
                        aria-hidden="true"
                        className="bg-aidest-blue/15 absolute inset-0 animate-ping rounded-full motion-reduce:animate-none"
                    />

                    <span className="bg-aidest-navy shadow-soft relative grid size-12 place-items-center rounded-full">
                        <span
                            aria-hidden="true"
                            className="bg-aidest-lime size-3 animate-pulse rounded-full motion-reduce:animate-none"
                        />
                    </span>
                </div>

                <p className="text-aidest-blue mt-5 text-xs font-extrabold tracking-[0.16em] uppercase">
                    Loading Aidest
                </p>

                <p className="text-aidest-muted mt-2 text-sm">Preparing the requested page.</p>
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
