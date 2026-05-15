export const DateFileName = (locale: string = navigator.language) => {
  const now = new Date();

  const formatter = new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const parts = formatter.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || '';

  const day = get('day');
  const month = get('month');
  const year = get('year');

  return locale.startsWith('pt')
    ? `${day}${month}${year}`
    : `${month}${day}${year}`;
};
