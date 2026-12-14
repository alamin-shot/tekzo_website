import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = (process.env.NEXT_PUBLIC_URL || 'https://www.tekzo.com.bd').replace(/\/$/, '');

    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/admin/', '/api/', '/cart/', '/checkout/', '/undefined/', '/customer/', '/affiliate-program/'],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}