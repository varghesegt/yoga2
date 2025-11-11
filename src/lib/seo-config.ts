export const siteConfig = {
  name: "Mindful Yoga with [Teacher Name]",
  url: "https://yourwebsite.com",
  description:
    "Discover a calm, sustainable yoga practice designed for your nervous system. Private sessions, small groups, and therapeutic classes in a gentle, supportive environment.",
  creator: "[Teacher Name]",
  ogImage: "/og-image.jpg",
};

export const defaultSEO = {
  title: siteConfig.name,
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

