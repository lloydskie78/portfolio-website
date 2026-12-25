const names = new Intl.DisplayNames(['en'], { type: 'region' });

export function countryName(code: string | null) {
  if (!code) return null;
  try {
    return names.of(code) ?? code;
  } catch {
    return code;
  }
}
