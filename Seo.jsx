import React, { useEffect } from 'react';
import data from '../site.config.json'; // Adjust this path to match your structure

export default function SEO() {
  // 1. Construct the complete structured data passport for Google
  const schemaData = {
    "@context": "https://schema.org",
    "@type": data.business_type,
    "name": data.business_name,
    "url": data.siteUrl,
    // "logo": `${data.siteUrl}/logo.png`, // Assumes logo is in public folder
    "description": data.seo.description,
    "telephone": data.contact.phone,
    "priceRange": "KES",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": data.location.street,
      "addressLocality": data.location.neighborhood,
      "addressRegion": data.location.city,
      "addressCountry": "KE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": data.location.lat,
      "longitude": data.location.lng
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        "opens": data.hours.opens,
        "closes": data.hours.closes
      }
    ],
    "sameAs": [
      data.contact.googleMapsLink,
      data.contact.instagramLink
    ]
  };

  // 2. Dynamic DOM Manipulation: Updates the page metadata natively inside Vite/React
  useEffect(() => {
    // Set standard browser title and descriptions
    document.title = `${data.businessName} | Best ${data.businessType} in ${data.location.neighborhood}, ${data.location.city}`;
    
    const updateMetaTag = (nameAttr, value, isProperty = false) => {
      const selector = isProperty ? `meta[property="${nameAttr}"]` : `meta[name="${nameAttr}"]`;
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        if (isProperty) tag.setAttribute('property', nameAttr);
        else tag.setAttribute('name', nameAttr);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    updateMetaTag('description', data.seo.description);
    updateMetaTag('keywords', data.seo.keywords);
    updateMetaTag('theme-color', data.seo.themeColor);

    // OpenGraph Meta Tags (Ensures WhatsApp link shares look highly professional with custom cards)
    updateMetaTag('og:title', data.businessName, true);
    updateMetaTag('og:description', data.seo.description, true);
    updateMetaTag('og:url', data.siteUrl, true);
    updateMetaTag('og:type', 'website', true);

  }, []);

  return (
    // 3. Inject the clean script element straight into the component hierarchy
    <script 
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}