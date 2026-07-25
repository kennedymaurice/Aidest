import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";

import { MainLayout } from "@/components/layout/MainLayout";
import { scrollToTop } from "@/utils/scrollToTop";

export function WebsiteLayout() {
    const { pathname } = useLocation();

    useEffect(() => {
        scrollToTop();
    }, [pathname]);

    return (
        <MainLayout>
            <Outlet />
        </MainLayout>
    );
}
