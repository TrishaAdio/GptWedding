import { localText } from './text.js';

export function injectEventSchema(config) {
  const nodes = config.events.map((event) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: localText(event.title, 'bn'),
    description: localText(event.note, 'bn'),
    startDate: event.start,
    endDate: new Date(new Date(event.start).getTime() + event.durationMinutes * 60000).toISOString(),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    inLanguage: 'bn',
    location: {
      '@type': 'Place',
      name: localText(event.venue, 'bn'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: localText(event.address, 'bn'),
        addressLocality: 'Kolkata',
        addressRegion: 'West Bengal',
        addressCountry: 'IN',
      },
      ...(event.coords ? { geo: { '@type': 'GeoCoordinates', latitude: event.coords.lat, longitude: event.coords.lng } } : {}),
    },
    image: [config.meta.ogImage],
    organizer: {
      '@type': 'Organization',
      name: localText(config.family.hosts, 'bn'),
    },
  }));

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(nodes);
  document.head.append(script);
}
