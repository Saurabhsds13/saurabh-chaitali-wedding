import { toast } from './utils.js';

/**
 * "Add to calendar": Google Calendar link + downloadable .ics file
 * (works with Apple Calendar, Outlook and most other calendar apps).
 * Everything is generated in the browser; no backend needed.
 */

const pad = (n) => String(n).padStart(2, '0');
const utc = (d) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;

export const activeEvents = (d) =>
  d.events
    .filter((e) => e.enabled && e.startsAt)
    .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));

/** Everything a calendar entry needs, derived from the event in weddingData.js */
export function eventInfo(d, e) {
  const start = new Date(e.startsAt);
  const end = new Date(start.getTime() + (e.durationMinutes || 180) * 60000);
  const mapsUrl = e.mapsUrl || (e.theme === 'wedding' ? d.wedding.location.mapsUrl : '');
  return {
    id: e.id,
    start,
    end,
    title: `${d.couple.groom} & ${d.couple.bride}: ${e.title}`,
    location: [e.venue, e.location].filter(Boolean).join(', '),
    details: [e.description, mapsUrl && `Directions: ${mapsUrl}`].filter(Boolean).join('\n\n'),
  };
}

export const googleUrl = (info) =>
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(info.title)}` +
  `&dates=${utc(info.start)}/${utc(info.end)}` +
  `&details=${encodeURIComponent(info.details)}` +
  `&location=${encodeURIComponent(info.location)}`;

const escText = (s) =>
  String(s).replaceAll('\\', '\\\\').replaceAll(';', '\\;').replaceAll(',', '\\,').replaceAll('\n', '\\n');

// RFC 5545: lines should be folded at 75 octets
const fold = (line) => {
  const out = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = ` ${rest.slice(74)}`;
  }
  out.push(rest);
  return out.join('\r\n');
};

export function buildIcs(infos) {
  const stamp = utc(new Date());
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Saurabh & Chaitali Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  infos.forEach((i) => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${i.id}-${utc(i.start)}@wedding-invitation`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${utc(i.start)}`,
      `DTEND:${utc(i.end)}`,
      `SUMMARY:${escText(i.title)}`,
      ...(i.location ? [`LOCATION:${escText(i.location)}`] : []),
      ...(i.details ? [`DESCRIPTION:${escText(i.details)}`] : []),
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escText(i.title)} is tomorrow`,
      'END:VALARM',
      'END:VEVENT',
    );
  });
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n');
}

export function initCalendar(data) {
  const download = (name, infos) => {
    const blob = new Blob([buildIcs(infos)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('Calendar file ready. Open it to save the date.');
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ics]');
    if (!btn) return;
    const id = btn.dataset.ics;
    const events = id === 'all' ? activeEvents(data) : activeEvents(data).filter((ev) => ev.id === id);
    if (events.length) download(`saurabh-chaitali-${id}`, events.map((ev) => eventInfo(data, ev)));
  });

  // close any open "Add to calendar" menu when tapping elsewhere
  document.addEventListener('click', (e) => {
    document.querySelectorAll('details.cal[open]').forEach((d) => {
      if (!d.contains(e.target)) d.removeAttribute('open');
    });
  });
}
