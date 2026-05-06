const ISO2_TO_ISO3: Record<string, string> = {
  UZ: 'UZB', RU: 'RUS', KZ: 'KAZ', PK: 'PAK', KG: 'KGZ',
  TJ: 'TJK', TM: 'TKM', AZ: 'AZE', GE: 'GEO', AM: 'ARM',
  CN: 'CHN', TR: 'TUR', IR: 'IRN', AF: 'AFG', IN: 'IND',
  DE: 'DEU', PL: 'POL', UA: 'UKR', BY: 'BLR', LT: 'LTU',
  LV: 'LVA', EE: 'EST', FI: 'FIN', SE: 'SWE', NO: 'NOR',
};

export function getISO3(code: string): string {
  return ISO2_TO_ISO3[code.toUpperCase()] || code.toUpperCase();
}

export function getFlagEmoji(countryCode: string): string {
  const code = countryCode.toUpperCase().slice(0, 2);
  return [...code].map(c => String.fromCodePoint(127397 + c.charCodeAt(0))).join('');
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const mins = String(d.getMinutes()).padStart(2, '0');
  return `${day}.${month}.${year} ${hours}:${mins}`;
}

export function formatCurrency(amount: number, currency: string): string {
  const symbols: Record<string, string> = { USD: '$', EUR: '€', UZS: "so'm", RUB: '₽' };
  const sym = symbols[currency] || currency;
  const formatted = amount.toLocaleString('en-US');
  return sym === '$' || sym === '€' || sym === '₽' ? `${sym}${formatted}` : `${formatted} ${sym}`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/[\s_]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

const AVATAR_COLORS = [
  '#6366F1', '#8B5CF6', '#EC4899', '#EF4444',
  '#F97316', '#EAB308', '#22C55E', '#14B8A6', '#3B82F6',
];

export function getAvatarColor(name: string): string {
  const idx = (name.charCodeAt(0) + (name.charCodeAt(1) || 0)) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}
