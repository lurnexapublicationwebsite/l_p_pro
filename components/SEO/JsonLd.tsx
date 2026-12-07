import React from 'react';

export default function JsonLd() {
  const schemaData = [
    // ── 1. Organization ──
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://lurnexa.in/#organization',
      'name': 'Lurnexa Publications',
      'legalName': 'LURNEXA PUBLICATIONS',
      'alternateName': ['LURNEXA PUBLICATIONS', 'Lurnexa', 'Lurnexa Publishing'],
      'url': 'https://lurnexa.in',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://lurnexa.in/Logo.png',
        'width': 512,
        'height': 512,
      },
      'image': 'https://lurnexa.in/Logo.png',
      'description': 'Lurnexa Publications (ISSN: 3139-9126 | ISO 9001:2015 Certified) is a premier scholarly publisher and techno-management hub based in Guntur, India. We publish peer-reviewed academic journals (GJPIR, ACIET, ARESS, CIMS, IAEES), university textbooks, and research monographs across engineering, management, economics, and social sciences.',
      'slogan': 'Empowering technology, innovation, and creativity through professional scholarly publishing',
      'foundingDate': '2024',
      'foundingLocation': {
        '@type': 'Place',
        'name': 'Guntur, Andhra Pradesh, India',
      },
      'areaServed': 'Worldwide',
      'numberOfEmployees': {
        '@type': 'QuantitativeValue',
        'minValue': 10,
        'maxValue': 50,
      },
      'hasCredential': [
        {
          '@type': 'EducationalOccupationalCredential',
          'credentialCategory': 'certification',
          'name': 'ISO 9001:2015 Certified',
          'description': 'Quality Management System Certification — ISO 9001:2015',
        },
      ],
      'identifier': [
        {
          '@type': 'PropertyValue',
          'propertyID': 'ISSN',
          'value': '3139-9126',
        },
      ],
      'sameAs': [
        'https://www.linkedin.com/company/lurnexa-publications/',
        'https://www.instagram.com/lurnexa_publications',
        'https://youtube.com/@lurnexapublications',
      ],
      'knowsAbout': [
        'Scholarly Publishing',
        'Peer-Reviewed Academic Journals',
        'Research Paper Publication',
        'Open Access Research',
        'University Textbooks',
        'Engineering Research',
        'Management Studies',
        'Economics & Social Sciences',
        'Computational Intelligence',
        'Electrical & Electronics Engineering',
      ],
      'publishingPrinciples': 'https://lurnexa.in/publications-ethics-policy',
      'email': 'lurnexapublication@gmail.com',
      'telephone': '+91-9133521829',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '130-187, Ramulavari Gudi Centre, Gorantla',
        'addressLocality': 'Guntur',
        'addressRegion': 'Andhra Pradesh',
        'postalCode': '522034',
        'addressCountry': 'IN',
      },
      'contactPoint': [
        {
          '@type': 'ContactPoint',
          'telephone': '+91-9133521829',
          'contactType': 'customer service',
          'email': 'lurnexapublication@gmail.com',
          'areaServed': 'Worldwide',
          'availableLanguage': ['English', 'Hindi', 'Telugu'],
        },
        {
          '@type': 'ContactPoint',
          'telephone': '+91-9347375817',
          'contactType': 'editorial & publishing support',
          'email': 'lurnexapublication@gmail.com',
          'areaServed': 'Worldwide',
          'availableLanguage': ['English'],
        },
      ],
      'founder': {
        '@type': 'Person',
        '@id': 'https://lurnexa.in/#founder',
        'name': 'Narendra Kumar Kurakula',
        'jobTitle': 'Founder & Director',
        'image': 'https://lurnexa.in/founder.jpeg',
        'worksFor': {
          '@type': 'Organization',
          '@id': 'https://lurnexa.in/#organization',
        },
      },
      'member': [
        {
          '@type': 'OrganizationRole',
          'member': {
            '@type': 'Person',
            'name': 'Narendra Kumar Kurakula',
          },
          'roleName': 'Founder & Director',
        },
      ],
    },

    // ── 2. Founder Person ──
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': 'https://lurnexa.in/#founder',
      'name': 'Narendra Kumar Kurakula',
      'jobTitle': 'Founder & Director',
      'image': 'https://lurnexa.in/founder.jpeg',
      'worksFor': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
        'name': 'Lurnexa Publications',
      },
      'url': 'https://lurnexa.in',
    },

    // ── 3. WebSite ──
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': 'https://lurnexa.in/#website',
      'url': 'https://lurnexa.in',
      'name': 'Lurnexa Publications',
      'description': 'Scholarly Academic Publishing, Research Journals & University Textbooks',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
      },
      'potentialAction': {
        '@type': 'SearchAction',
        'target': {
          '@type': 'EntryPoint',
          'urlTemplate': 'https://lurnexa.in/textbooks/store?q={search_term_string}',
        },
        'query-input': 'required name=search_term_string',
      },
    },

    // ── 5. SiteNavigationElement (helps Google build rich sitelinks) ──
    {
      '@context': 'https://schema.org',
      '@type': 'SiteNavigationElement',
      '@id': 'https://lurnexa.in/#navigation',
      'name': 'Main Navigation',
      'hasPart': [
        {
          '@type': 'SiteNavigationElement',
          'name': 'Home',
          'url': 'https://lurnexa.in/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Journals',
          'url': 'https://lurnexa.in/journal/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'ACIET Journal',
          'url': 'https://lurnexa.in/journal/aciet/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'ARESS Journal',
          'url': 'https://lurnexa.in/journal/aress/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'CIMS Journal',
          'url': 'https://lurnexa.in/journal/cims/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'IAEES Journal',
          'url': 'https://lurnexa.in/journal/iaees/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Research Articles',
          'url': 'https://lurnexa.in/Articles/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Textbooks Store',
          'url': 'https://lurnexa.in/textbooks/store/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Machine Learning Textbook',
          'url': 'https://lurnexa.in/textbooks/machine-learning/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'DBMS Textbook',
          'url': 'https://lurnexa.in/textbooks/dbms/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'AI Textbook',
          'url': 'https://lurnexa.in/textbooks/artificial-intelligence/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Microeconomics Textbook',
          'url': 'https://lurnexa.in/textbooks/microeconomics/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Data Streaming Textbook',
          'url': 'https://lurnexa.in/textbooks/data-streaming/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Python Programming Textbook',
          'url': 'https://lurnexa.in/textbooks/python-programming/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'NoSQL Databases Using MongoDB',
          'url': 'https://lurnexa.in/textbooks/nosql-mongodb/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Gallery',
          'url': 'https://lurnexa.in/gallery/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Archive',
          'url': 'https://lurnexa.in/Archive/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'About Us',
          'url': 'https://lurnexa.in/aboutus/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Contact',
          'url': 'https://lurnexa.in/contact/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Services',
          'url': 'https://lurnexa.in/services/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Submit Your Article',
          'url': 'https://lurnexa.in/submityourarticle/',
        },
        {
          '@type': 'SiteNavigationElement',
          'name': 'Author Guidelines',
          'url': 'https://lurnexa.in/author-guidelines/',
        },
      ],
    },

    // ── 6. ImageGallery (makes gallery discoverable as a collection) ──
    {
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      '@id': 'https://lurnexa.in/gallery/#imagegallery',
      'name': 'Lurnexa Publications Gallery',
      'description': 'Photo gallery capturing milestones, celebrations, and distinguished visitors at Lurnexa Publications.',
      'url': 'https://lurnexa.in/gallery/',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
      },
    },

    // ── 7. CollectionPage for Textbook Store (product listing) ──
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': 'https://lurnexa.in/textbooks/store/#collectionpage',
      'name': 'Lurnexa Bookstore - Academic Textbooks',
      'description': 'Browse, preview, and purchase peer-reviewed academic textbooks published by Lurnexa Publications. Available in paperback and digital PDF.',
      'url': 'https://lurnexa.in/textbooks/store/',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
      },
      'mainEntity': {
        '@type': 'ItemList',
        'numberOfItems': 14,
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'MACHINE LEARNING: A Structured Approach to Algorithms and Intelligent Systems',
            'url': 'https://lurnexa.in/textbooks/machine-learning/',
            'image': 'https://lurnexa.in/portal_coverpages/ml.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'DATABASE MANAGEMENT SYSTEMS: Concepts, Design and Implementation',
            'url': 'https://lurnexa.in/textbooks/dbms/',
            'image': 'https://lurnexa.in/portal_coverpages/dbms.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': 'FOUNDATIONS OF ARTIFICIAL INTELLIGENCE: Concepts, Techniques and Applications',
            'url': 'https://lurnexa.in/textbooks/artificial-intelligence/',
            'image': 'https://lurnexa.in/portal_coverpages/ai.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 4,
            'name': 'DATA STREAMING AND ANALYSIS',
            'url': 'https://lurnexa.in/textbooks/data-streaming/',
            'image': 'https://lurnexa.in/portal_coverpages/data_streaming.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 5,
            'name': 'Indian Mineral Import Policy Options: An Economywide Analysis',
            'url': 'https://lurnexa.in/textbooks/mineral-policy/',
            'image': 'https://lurnexa.in/portal_coverpages/minerals.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 6,
            'name': 'PRINCIPLES OF MICROECONOMICS FOR BUSINESS AND MANAGEMENT',
            'url': 'https://lurnexa.in/textbooks/microeconomics/',
            'image': 'https://lurnexa.in/portal_coverpages/microeconomics.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 7,
            'name': 'PYTHON PROGRAMMING: PRINCIPLES AND PRACTICE',
            'url': 'https://lurnexa.in/textbooks/python-programming/',
            'image': 'https://lurnexa.in/portal_coverpages/python_programming.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 8,
            'name': 'NOSQL DATABASES USING MONGODB',
            'url': 'https://lurnexa.in/textbooks/nosql-mongodb/',
            'image': 'https://lurnexa.in/portal_coverpages/nosql.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 9,
            'name': 'ENTREPRENEURSHIP DEVELOPMENT: CONCEPTS TO CREATION',
            'url': 'https://lurnexa.in/textbooks/entrepreneurship/',
            'image': 'https://lurnexa.in/portal_coverpages/entrepreneurship.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 10,
            'name': 'C PROGRAMMING In 24 Days',
            'url': 'https://lurnexa.in/textbooks/c-programming/',
            'image': 'https://lurnexa.in/portal_coverpages/CPROGRAMMING.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 11,
            'name': 'Data Analytics for Business: Concepts, Methods, Visualization, and AI-Driven Decision Making',
            'url': 'https://lurnexa.in/textbooks/data-analytics/',
            'image': 'https://lurnexa.in/portal_coverpages/data_analytics.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 12,
            'name': 'Parallel and Distributed Computing',
            'url': 'https://lurnexa.in/textbooks/parallel-and-distributed-computing/',
            'image': 'https://lurnexa.in/portal_coverpages/pdc.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 13,
            'name': 'Fundamental of Power BI',
            'url': 'https://lurnexa.in/textbooks/fundamental-of-power-bi/',
            'image': 'https://lurnexa.in/portal_coverpages/fpb.jpeg',
          },
          {
            '@type': 'ListItem',
            'position': 14,
            'name': 'Prompt Engineering for PhD Research',
            'url': 'https://lurnexa.in/textbooks/prompt-engineering-for-phd-research/',
            'image': 'https://lurnexa.in/portal_coverpages/pe.jpeg',
          },
        ],
      },
    },

    // ── 8. Periodical schemas for each journal ──
    {
      '@context': 'https://schema.org',
      '@type': 'Periodical',
      '@id': 'https://lurnexa.in/journal/#gjpir',
      'name': 'Global Journal for Progressive Innovation and Research (GJPIR)',
      'alternateName': 'GJPIR',
      'url': 'https://lurnexa.in/journal/',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
      },
      'image': 'https://lurnexa.in/Gjpir.png',
      'description': 'GJPIR is a peer-reviewed multidisciplinary academic journal by Lurnexa Publications covering engineering, economics, management, and social sciences.',
      'issn': '3139-9126',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Periodical',
      '@id': 'https://lurnexa.in/journal/aciet/#periodical',
      'name': 'Advanced Computational Intelligence & Emerging Technologies (ACIET)',
      'alternateName': 'ACIET',
      'url': 'https://lurnexa.in/journal/aciet/',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
      },
      'image': 'https://lurnexa.in/Aciet.png',
      'issn': '3139-9126',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Periodical',
      '@id': 'https://lurnexa.in/journal/aress/#periodical',
      'name': 'Advanced Research in Economics & Social Sciences (ARESS)',
      'alternateName': 'ARESS',
      'url': 'https://lurnexa.in/journal/aress/',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
      },
      'image': 'https://lurnexa.in/Aress.png',
      'issn': '3139-9126',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Periodical',
      '@id': 'https://lurnexa.in/journal/cims/#periodical',
      'name': 'Center for Innovative Management Studies (CIMS)',
      'alternateName': 'CIMS',
      'url': 'https://lurnexa.in/journal/cims/',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
      },
      'image': 'https://lurnexa.in/Cimss.png',
      'issn': '3139-9126',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Periodical',
      '@id': 'https://lurnexa.in/journal/iaees/#periodical',
      'name': 'Institute of Advanced Electrical & Electronics Studies (IAEES)',
      'alternateName': 'IAEES',
      'url': 'https://lurnexa.in/journal/iaees/',
      'publisher': {
        '@type': 'Organization',
        '@id': 'https://lurnexa.in/#organization',
      },
      'image': 'https://lurnexa.in/Iaees.png',
      'issn': '3139-9126',
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
