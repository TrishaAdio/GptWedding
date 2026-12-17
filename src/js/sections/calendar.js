import { localText } from '../utils/text.js';

export function downloadEventICS(config, id, locale) {
  const event = getEvent(config, id);
  const start = new Date(event.start);
  const end = new Date(start.getTime() + event.durationMinutes * 60_000);
  const title = localText(event.title, locale);
  const location = `${localText(event.venue, locale)}, ${localText(event.address, locale)}`;
  const description = localText(event.note, locale);
  const uid = `${event.id}-${start.getTime()}@arnab-rituparna-wedding`;
  const content = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Arnab and Rituparna//Wedding Invitation//BN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${escapeICS(title)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${event.id}.ics`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export function getGoogleCalendarUrl(config, id, locale) {
  const event = getEvent(config, id);
  const start = new Date(event.start);
  const end = new Date(start.getTime() + event.durationMinutes * 60_000);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: localText(event.title, locale),
    dates: `${toICSDate(start)}/${toICSDate(end)}`,
    details: localText(event.note, locale),
    location: `${localText(event.venue, locale)}, ${localText(event.address, locale)}`,
    ctz: config.locale.timezone,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function getEvent(config, id) {
  return config.events.find((event) => event.id === id) || config.events.find((event) => event.id === 'wedding');
}

function toICSDate(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeICS(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}
