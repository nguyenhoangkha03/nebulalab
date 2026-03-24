import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description?: string;
    canonical?: string;
    type?: string;
    image?: string;
    keywords?: string;
}

const SEO: React.FC<SEOProps> = ({ 
    title, 
    description = "NebulaLab - Creating Future Technology. A technology team creating breakthrough solutions across all platforms - from web, mobile, desktop to AI and games.",
    canonical,
    type = 'website',
    image = '/images/logo/logo-fav.png',
    keywords
}) => {
    const siteTitle = "NebulaLab";
    const fullTitle = title === siteTitle ? siteTitle : `${title} | ${siteTitle}`;
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const canonicalUrl = canonical || url;

    return (
        <Helmet>
            {/* Standard metadata tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="robots" content="index, follow" />
            {keywords && <meta name="keywords" content={keywords} />}
            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph tags */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={image} />
            <meta property="og:site_name" content={siteTitle} />

            {/* Twitter tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
};

export default SEO;
