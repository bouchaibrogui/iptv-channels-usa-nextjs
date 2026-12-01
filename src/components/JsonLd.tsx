export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const arr = Array.isArray(data) ? data : [data];
  return (
    <>
      {arr.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
        />
      ))}
    </>
  );
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'IPTV Channels USA',
    alternateName: ['IPTV Channels', 'iptv-channels-usa'],
    url: 'https://iptv-channels-usa.com/',
    logo: 'https://iptv-channels-usa.com/logo-channels-usa.svg',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+212-604-034-330',
      contactType: 'customer service',
      availableLanguage: ['English'],
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'IPTV Channels USA',
    url: 'https://iptv-channels-usa.com/',
    inLanguage: 'en',
  };
}

export function breadcrumbJsonLd(pageName: string, pagePath: string) {
  const base = orgJsonLd().url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: base },
      { '@type': 'ListItem', position: 2, name: pageName, item: `${base}${pagePath}` },
    ],
  };
}
