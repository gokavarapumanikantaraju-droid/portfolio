import React from 'react';
import { Helmet } from 'react-helmet-async';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function SEO() {
  const { personalInfo } = PORTFOLIO_DATA;
  const siteUrl = 'https://gokavarapumanikantaraju-droid.github.io/portfolio';
  const pageTitle = `${personalInfo.fullName} — Graduate ECE Portfolio`;
  const metaDescription = `${personalInfo.fullName} - Electronics & Communication Engineer specializing in Quantum Computing, VLSI Design, AWS Cloud, and IoT Embedded Systems. AQVH 2025 Runner Up.`;

  const structuredDataPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": personalInfo.fullName,
    "jobTitle": personalInfo.title,
    "email": personalInfo.email,
    "telephone": personalInfo.phone,
    "url": siteUrl,
    "sameAs": [personalInfo.linkedin],
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "B V C College of Engineering"
      },
      {
        "@type": "EducationalOrganization",
        "name": "V S M College of Engineering"
      }
    ],
    "knowsAbout": [
      "Quantum Computing",
      "VLSI Design",
      "Embedded IoT",
      "AWS Cloud",
      "C Programming",
      "Python",
      "Full Stack Development"
    ]
  };

  const structuredDataWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": pageTitle,
    "url": siteUrl
  };

  return (
    <Helmet>
      {/* Basic Meta */}
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content="Gokavarapu Manikanta Raju, Manikanta Raju, Quantum Computing, VLSI Design, AQVH 2025, BVC Engineering, Electronics Engineer, Embedded Systems, AWS Cloud, Full Stack Developer" />
      <meta name="author" content={personalInfo.fullName} />
      <link rel="canonical" href={siteUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={`${siteUrl}/assets/og-image.jpg`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={`${siteUrl}/assets/og-image.jpg`} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredDataPerson)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(structuredDataWebSite)}
      </script>
    </Helmet>
  );
}
