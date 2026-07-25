import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { MethodologySection } from "@/components/sections/MethodologySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function HomePage() {
    useDocumentTitle();

    return (
        <>
            <HeroSection />
            <ServicesSection />
            <MethodologySection />
            <IndustriesSection />
            <CaseStudiesSection />
            <TeamSection />
        </>
    );
}
