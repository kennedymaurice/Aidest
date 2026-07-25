import { useEffect } from "react";

const siteName = "Aidest Consultancy Group";

export function useDocumentTitle(title?: string) {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = title ? `${title} | ${siteName}` : siteName;

        return () => {
            document.title = previousTitle;
        };
    }, [title]);
}
