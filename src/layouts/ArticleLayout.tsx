import { Outlet } from "react-router";

import { Container } from "@/components/common/Container";

export function ArticleLayout() {
    return (
        <Container size="narrow" className="py-16 sm:py-20">
            <Outlet />
        </Container>
    );
}
