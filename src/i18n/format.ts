const monthNames: Record<string, string> = {
  January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio',
  July: 'julio', August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre',
};

export function localizeDateRange(value: string, locale: string): string {
  if (locale !== 'es') return value;
  const monthPattern = new RegExp(`\\b(${Object.keys(monthNames).join('|')})\\b`, 'g');
  return value.replace(monthPattern, (month) => monthNames[month]).replace(/\bPresent\b/g, 'Actualidad');
}
