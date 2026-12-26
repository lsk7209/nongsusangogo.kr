// Picks the Korean particle that matches the final consonant of `text`.
export function withJosa(text: string, withFinal: string, withoutFinal: string) {
  const last = text.trim().at(-1);
  if (!last) {
    return `${text}${withoutFinal}`;
  }
  const code = last.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) {
    return `${text}${withoutFinal}`;
  }
  return `${text}${(code - 0xac00) % 28 === 0 ? withoutFinal : withFinal}`;
}
