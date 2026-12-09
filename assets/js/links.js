/* Records saved before the move still point at the old addresses. This sends those links to the new portal
   at the moment someone uses them. It only listens for clicks and key presses; nothing runs in the background. */
const SECTIONS = 'cases|chambers|docket|document-drafting|enforcement-services|file|financials|hearings|process|reports|service|settings|sign';
const OLD = new RegExp('^https?://(?:(?:www|judiciary|ecourts)\\.)?migovt\\.org/(?:courts/)?(?:online-services/portal/(?:dashboard/)?(.*)|(documents/.*)|((?:' + SECTIONS + ')/.*))$', 'i');
export const newAddress = url => {
  const m = OLD.exec(String(url || '')); if (!m) return url;
  const p = m[1] ?? m[2] ?? m[3];
  return 'https://ecourts.migovt.org/' + (/^documents\//i.test(p) ? '' : 'dashboard/') + p;
};
const fix = e => {
  const a = e.target.closest?.('a[href]'); if (!a) return;
  const next = newAddress(a.href); if (next !== a.href) a.href = next;
};
['pointerdown', 'keydown', 'click'].forEach(t => document.addEventListener(t, fix, true));