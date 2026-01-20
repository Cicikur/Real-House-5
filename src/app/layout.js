import { Archivo } from "next/font/google";
import Script from 'next/script';
import "./globals.css";
import NavigationBar from "@/components/navbar/NavigationBar";
import Footer from "@/components/Footer/Footer";

const archivo = Archivo({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '900'],
    display: 'swap',
})

export const metadata = {
    title: "House 5 Nightclub Tivat - The Ultimate Nightlife Experience",
    description: "House 5 Nightclub offers an unforgettable nightlife experience with top DJs, and amazing atmosphere. Weekly lineup WED, FRI and SAT. Open 11PM-3AM.",
    keywords: "nightclub, House 5, nightlife, parties, events, DJs, music, dance, clubbing, Tivat, Montenegro",
    openGraph: {
        title: 'House 5 Nightclub Tivat - The Ultimate Nightlife Experience',
        description: 'House 5 Nightclub offers an unforgettable nightlife experience with top DJs, amazing atmosphere. Weekly lineup WED, FRI & SAT. Open 11PM-3AM.',
        url: 'https://www.house5.club/',
        siteName: 'House 5 Nightclub',
        images: [
            {
                url: 'https://www.house5.club/thumberino.png',
                width: 1200,
                height: 630,
                alt: 'House 5 Nightclub',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'House 5 Nightclub Tivat - The Ultimate Nightlife Experience',
        description: 'House 5 Nightclub offers an unforgettable nightlife experience with top DJs, amazing atmosphere. Weekly lineup WED, FRI & SAT. Open 11PM-3AM.',
        images: ['https://www.house5.club/thumberino.png'],
    },
    alternates: {
        canonical: 'https://www.house5.club/',
    },
    icons: {
        icon: '/favicon.ico',
        apple: '/apple-icon.png',
    },
    robots: 'index, follow',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <head>
            <link href='https://api.mapbox.com/mapbox-gl-js/v2.8.1/mapbox-gl.css' rel='stylesheet' />
            {/* Schema.org structured data */}
            <Script
                id="schema-org-data"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'NightClub',
                        'name': 'House 5',
                        'image': '/thumberino.png',
                        '@id': 'https://www.house5.club/',
                        'url': 'https://www.house5.club/',
                        'telephone': '+38267550505',
                        'address': {
                            '@type': 'PostalAddress',
                            'streetAddress': '5 Luke Tomanovica',
                            'addressLocality': 'Tivat',
                            'postalCode': '85320',
                            'addressCountry': 'Montenegro'
                        },
                        'sameAs': [
                            'https://www.facebook.com/house5tivat/',
                            'https://twitter.com/house5tivat?s=09',
                            'https://www.instagram.com/house5_tivat/'
                        ]
                    })
                }}
            />
        </head>
        <body
            style={{
                fontFamily: archivo.style.fontFamily,
                backgroundImage: `url('/assets/hero/bg.png')`,
            }}
        >
        {/* Google Tag Manager (noscript) */}
        <noscript>
            <iframe
                src="https://www.googletagmanager.com/ns.html?id=GTM-N8PG5HWC"
                height="0"
                width="0"
                style={{ display: 'none', visibility: 'hidden' }}
            ></iframe>
        </noscript>

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
            {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-N8PG5HWC');
          `}
        </Script>

        {children}
        </body>
        </html>
    );
}