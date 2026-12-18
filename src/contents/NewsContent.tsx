import React from "react";
import CustomLink from "../components/CustomComponents/CustomLink";

export interface NewsItem {
    message: React.ReactNode;
    date: string;
}


export const newsItems: NewsItem[] = [
    {
        message: (
            <>
                Our poster received the <strong>Social Impact Award</strong> at the 2026{' '}
                <CustomLink
                    text="University of Michigan AI Symposium"
                    href="https://ai.engin.umich.edu/events/2026-ai-symposium/"
                />
                !
            </>
        ),
        date: 'Oct 2026',
    },
    {
        message: 'Our paper MIND was conditionally accepted to CHI 2026. See you in Barcelona!\n',
        date: 'Jan 2026',
    },
    // {
    //     message: (
    //         <>
    //             New project launch: <Link href="https://example.com" target="_blank" rel="noopener noreferrer">Read more</Link>
    //         </>
    //     ),
    //     date: 'Dec 2025',
    // },
];
