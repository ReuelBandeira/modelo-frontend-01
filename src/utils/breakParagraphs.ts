import { sanitizeHtmlString } from './sanitizeHtmlString';

export function breakIntoParagraphs(text: string): string[] {
  const normalizadText = text.replace(/\n{2,}/g, '\n');
  const paragraphs = normalizadText
    .split('\n')
    .map((string) => sanitizeHtmlString(string));

  return paragraphs.map((p) => p.trim()).filter((p) => p.length > 0);
}
