const dateFormatter = new Intl.DateTimeFormat('ja-JP', {
  dateStyle: 'long',
  timeZone: 'Asia/Tokyo',
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function toDateString(date: Date): string {
  return date.toISOString().slice(0, 10);
}
