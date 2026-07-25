import { HiArrowLeft } from "react-icons/hi2";
import { Link } from "react-router";

import { buttonStyles } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function NotFoundPage() {
    useDocumentTitle("Page Not Found");

    return (
        <section className="bg-aidest-glow bg-aidest-grid grid min-h-[70vh] place-items-center py-20 text-white">
            <Container className="text-center">
                <p className="text-aidest-lime font-display text-8xl font-extrabold">404</p>
                <h1 className="mt-5 text-balance font-display text-4xl font-extrabold sm:text-5xl">
                    This page could not be found.
                </h1>
                <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/65">
                    The address may be incorrect, or the page may have moved during the website
                    revamp.
                </p>
                <Link
                    to="/"
                    className={buttonStyles({
                        variant: "primary",
                        size: "lg",
                        className: "mt-8",
                    })}
                >
                    <HiArrowLeft className="size-5" aria-hidden="true" />
                    Return home
                </Link>
            </Container>
        </section>
    );
}
