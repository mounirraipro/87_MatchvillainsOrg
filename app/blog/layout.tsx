import type { Metadata } from 'next';
import ArticleSchemaInjector from '../components/ArticleSchemaInjector';

export const metadata: Metadata = {
    title: 'Blog – Tips, News & Insights',
    description: 'Read the Match Villains blog for game tips, guides, and the latest updates from our community.',
    keywords: ['Match Villains blog', 'game tips', 'game guides', 'game articles'],
    alternates: {
        canonical: '/blog',
    },
};

export default function BlogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <ArticleSchemaInjector />
            {children}
        </>
    );
}
