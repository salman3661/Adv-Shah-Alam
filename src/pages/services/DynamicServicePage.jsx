import React from 'react';
import ServicePage from '../../components/ServicePage';
import { SERVICE_PAGES_EN, SERVICE_PAGES_BN } from '../../content/servicePagesData.mjs';

export default function DynamicServicePage({ slug, lang = 'en' }) {
  const data = lang === 'bn' ? SERVICE_PAGES_BN[slug] : SERVICE_PAGES_EN[slug];
  return <ServicePage data={data} />;
}
