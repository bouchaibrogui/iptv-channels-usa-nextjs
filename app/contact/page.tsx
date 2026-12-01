import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact IPTV Channels USA on WhatsApp around the clock: +212 604 034 330 or info@iptv-channels-usa.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://iptv-channels-usa.com/contact', languages: { en: 'https://iptv-channels-usa.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
