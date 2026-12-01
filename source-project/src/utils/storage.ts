import type {CardData, CardType} from '../types';
const KEY = 'cardify3d.cards.v1';
const TYPES: CardType[] = ['business', 'student', 'employee'];
const MAX_CARDS = 200;
const MAX_TEXT = 120;
export function isCard(value: unknown): value is CardData {
  if (!value || typeof value !== 'object') return false;
  const c = value as Record<string, unknown>;
  return typeof c.id === 'string' && c.id.length <= 100 &&
    TYPES.includes(c.type as CardType) &&
    typeof c.name === 'string' && c.name.length <= MAX_TEXT &&
    typeof c.createdAt === 'number' && Number.isFinite(c.createdAt) &&
    ['title','company','bio','email','phone','website','photo','identifier','department','year','validity','joining','logo','template','color','qrContent'].every(k => typeof c[k] === 'string' && (c[k] as string).length <= (k === 'photo' || k === 'logo' ? 1_500_000 : k === 'bio' ? 500 : MAX_TEXT)) &&
    typeof c.qr === 'boolean';
}
export function loadCards(): CardData[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCard).slice(0, MAX_CARDS);
  } catch { return []; }
}
export function saveCards(cards: CardData[]): boolean {
  try {
    if (cards.length > MAX_CARDS) return false;
    localStorage.setItem(KEY, JSON.stringify(cards));
    return true;
  } catch { return false; }
}
