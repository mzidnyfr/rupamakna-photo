import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
}

const SEO = ({ 
  title = "Rupamakna Creative | Jasa Fotografi & Videografi Profesional Ponorogo", 
  description = "Abadikan momen berharga Anda dengan Rupamakna Creative. Spesialis Wedding, Graduation, dan Cinematic Video di Ponorogo dan sekitarnya.",
  keywords = "fotografer ponorogo, videografer ponorogo, wedding photography, graduation photo, rupamakna creative, rm capture",
  ogImage = "/placeholder.svg",
  ogType = "website"
}: SEOProps) => {
  const siteTitle = title.includes("Rupamakna") ? title : `${title} | Rupamakna Creative`;

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Canonical Link */}
      <link rel="canonical" href={window.location.href} />
    </Helmet>
  );
};

export default SEO;