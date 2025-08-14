import type { Metadata } from 'next';
import { Unbounded, Manrope } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

const fontManrope = Manrope({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-manrope',
});

const fontUnbounded = Unbounded({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-unbounded',
});

export const metadata: Metadata = {
  title: '100% Free GP & Medical Practice Name Generator Tool. No Signups.',
  description:
    '100% free medical practice name generator. No signup. Get instant name ideas + domain & country TLD checks, brand guidelines, and color palettes.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: '100% Free GP & Medical Practice Name Generator Tool. No Signups.',
    description:
      '100% free medical practice name generator. No signup. Get instant name ideas + domain & country TLD checks, brand guidelines, and color palettes.',
    url: 'https://pracxcel.com.au', // Replace with actual domain
    siteName: 'Pracxcel',
    images: [
      {
        url: '/og-image.png', // Replace with actual OG image URL
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://freemedicalpracticenamegenerator.pracxcel.com/",
      "url": "https://freemedicalpracticenamegenerator.pracxcel.com/",
      "name": "Free Medical Practice Name Generator Tool",
      "description": "Instant, 100% free medical practice name generator with domain & country TLD checks, mini brand kit, and color palette suggestions. No signup.",
      "inLanguage": "en",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://freemedicalpracticenamegenerator.pracxcel.com/",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://freemedicalpracticenamegenerator.pracxcel.com/",
      "name": "Free Medical Practice Name Generator Tool",
      "url": "https://freemedicalpracticenamegenerator.pracxcel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://freemedicalpracticenamegenerator.pracxcel.com/_next/image?url=%2Flogo.png%3Fv%3D2&w=256&q=75",
        "width": 120,
        "height": 120
      },
      "sameAs": [
        "https://www.facebook.com/share/14PSk8gJ4XL/",
        "https://www.linkedin.com/company/free-medical-practice-name-generator-tool/",
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://freemedicalpracticenamegenerator.pracxcel.com/",
      "name": "Free Medical Practice Name Generator Tool",
      "url": "https://freemedicalpracticenamegenerator.pracxcel.com/",
      "description": "Generate memorable medical practice names instantly — free, no signup. Includes domain & country TLD checks, mini brand kit, color palette suggestions, and logo prompts. Compatible with modern browsers.",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "softwareVersion": "1.0.0",
      "datePublished": "2024-09-01",
      "dateModified": "2025-08-13",
      "isAccessibleForFree": true,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      },
      "author": {
        "@type": "Organization",
        "@id": "https://freemedicalpracticenamegenerator.pracxcel.com/"
      },
      "publisher": {
        "@type": "Organization",
        "@id": "https://freemedicalpracticenamegenerator.pracxcel.com/"
      },
      "screenshot": [
        {
          "@type": "ImageObject",
          "url": "https://freemedicalpracticenamegenerator.pracxcel.com/_next/image?url=%2Flogo.png%3Fv%3D2&w=256&q=75",
          "caption": "Free Medical Practice Name Generator Tool"
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "bestRating": "5",
        "ratingCount": 176,
        "reviewCount": 154
      },
      "interactionStatistic": [
        {
          "@type": "InteractionCounter",
          "interactionType": {
            "@type": "Action",
            "name": "UseAction"
          },
          "userInteractionCount": 254321
        }
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "GPs, General Practitioners, medical practice owners, clinic startups"
      },
      "mainEntity": {
        "@type": "WebPage",
        "@id": "https://freemedicalpracticenamegenerator.pracxcel.com/"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Dr. Ben Carter"
          },
          "datePublished": "2025-03-02",
          "reviewBody": "Saved us weeks of brainstorming. Instantly found a memorable clinic name and a matching .com domain. Brand kit suggestions were spot-on.",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Sarah L."
          },
          "datePublished": "2025-04-20",
          "reviewBody": "Fast and useful — loved the country TLD check feature for our multi-location clinic expansion.",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "4",
            "bestRating": "5"
          }
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Organization",
            "name": "The Health Hub (verified owner)"
          },
          "datePublished": "2025-04-05",
          "reviewBody": "Great free tool. The logo prompts made our designer's job easier and we secured the domain within minutes.",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          }
        }
      ]
    }
  ]
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={cn(
          'min-h-screen bg-background font-body antialiased',
          fontManrope.variable,
          fontUnbounded.variable
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
