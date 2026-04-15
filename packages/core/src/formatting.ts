export function format(date: Date, locale: string = 'en-US') {
  return new Intl.DateTimeFormat(locale).format(date);
}
