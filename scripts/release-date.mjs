// Announcement and verification dates are calendar days. Do not shift them
// into the time zone of the machine that builds the site.
const formatter = new Intl.DateTimeFormat('en-US', {dateStyle: 'long', timeZone: 'UTC'});

export function calendarDate(iso) {
  const day = new Date(iso + 'T00:00:00Z');
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== iso) {
    throw new Error('Invalid calendar date: ' + iso);
  }
  return formatter.format(day);
}
