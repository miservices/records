/* Records saved before the move still point at the old addresses. This sends those links to the new portal
   at the moment someone uses them. It only listens for clicks and key presses; nothing runs in the background. */
const OLD = /^https?:\/\/(?:(?:www|judiciary|ecourts)\.)?migovt\.org\/(?:courts\/)?(?:online-services\/portal\/(?:dashboard\/)?(.*)|(documents\/.*))$/i;
export const newAddress = url => { const m = OLD.exec(String(url || '')); return m ? 'https://ecourts.migovt.org/' + (m[1] ?? m[2]) : url; };
const fix = e => {
  const a = e.target.closest?.('a[href]'); if (!a) return;
  const next = newAddress(a.href); if (next !== a.href) a.href = next;
};
['pointerdown', 'keydown', 'click'].forEach(t => document.addEventListener(t, fix, true));