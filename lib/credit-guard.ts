type Seal = {
  holders: { name: string; url: string }[];
  site: string;
  line: string;
  hosts: number[];
  text: Record<string, [copy: string, copyright: string, original: string, keep: string]>;
};

/**
 * Puts the author credit back when it is removed, changed, or hidden, and points a copy on another host to the original.
 * Self-contained: the layout inlines it with `toString()`, and the bundle runs a second copy.
 */
export function guardCredit(sealed: string): () => void {
  const d = document;
  const dot = sealed.indexOf('.');
  const key = Number(sealed.slice(0, dot));
  const bytes = Uint8Array.from(atob(sealed.slice(dot + 1)), (c, i) => c.charCodeAt(0) ^ ((key + i * 7) & 255));
  const seal = JSON.parse(new TextDecoder().decode(bytes)) as Seal;

  const hash = (value: string) => {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
    return h >>> 0;
  };
  const host = location.hostname;
  const home = [host, host.split('-').slice(-2).join('-')].some((h) => seal.hosts.includes(hash(h)));

  const visible = (el: Element) => {
    const box = el.getBoundingClientRect();
    if (box.width < 40 || box.height < 8) return false;
    return el.checkVisibility ? el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true;
  };
  // Translation proxies rewrite links, so links count only away from home.
  const intact = (selector: string) =>
    Array.from(d.querySelectorAll(selector)).some((el) => {
      const links = Array.from(el.querySelectorAll('a'), (a) => a.href);
      const linked = [...seal.holders.map((h) => h.url), seal.site].every((url) => links.some((href) => href.startsWith(url)));
      return seal.holders.every((h) => (el.textContent ?? '').includes(h.name)) && (home || linked) && visible(el);
    });

  const link = (href: string, label: string) => {
    const a = d.createElement('a');
    a.href = href;
    a.textContent = label;
    a.translate = false;
    a.style.cssText = 'color:inherit!important;font-weight:700;text-decoration:underline;overflow-wrap:anywhere';
    return a;
  };
  const holderLinks = () => seal.holders.flatMap((h, i) => (i > 0 ? [', ', link(h.url, h.name)] : [link(h.url, h.name)]));
  const add = (attr: string, css: string, parts: (string | Node)[]) => {
    const el = d.createElement('aside');
    el.setAttribute(attr, '');
    el.style.cssText = `display:block!important;visibility:visible!important;opacity:1!important;box-sizing:border-box;width:100%;padding:12px 16px;text-align:center;font:600 15px/1.6 system-ui,sans-serif;background:#fff3bf;color:#302000;${css}`;
    el.append(...parts);
    d.body.append(el);
    return el;
  };

  const check = () => {
    const t = seal.text[(d.documentElement.lang || 'en').slice(0, 2)] ?? seal.text.en;
    const canonical = d.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? '';
    const page = canonical.startsWith(seal.site) ? canonical : seal.site;
    const original = link(page, decodeURI(page));
    if (!intact('[data-credit]')) {
      restored?.remove();
      restored = add('data-credit', '', [`${seal.line} · ${t[1]}`, ...holderLinks(), ` · ${t[2]}`, original, ` · ${t[3]}`]);
      left--;
    }
    if (!home && !intact('[data-credit-bar]')) {
      bar?.remove();
      bar = add('data-credit-bar', 'position:sticky;bottom:0;z-index:2147483647;border-top:2px solid #946200', [
        `${t[0]} ${t[1]}`,
        ...holderLinks(),
        ` · ${t[2]}`,
        original.cloneNode(true),
      ]);
      d.documentElement.style.setProperty('--credit-bar', `${bar.offsetHeight}px`);
      left--;
    }
    // Something else keeps removing it. Stop instead of looping.
    if (left <= 0) stop();
  };

  let restored: HTMLElement | undefined;
  let bar: HTMLElement | undefined;
  let left = 40;
  let timer = 0;
  const observer = new MutationObserver(() => {
    timer ||= window.setTimeout(() => {
      timer = 0;
      check();
    }, 400);
  });
  const start = () => {
    check();
    observer.observe(d.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['style', 'class', 'hidden', 'href'],
    });
  };
  const stop = () => {
    observer.disconnect();
    clearTimeout(timer);
    d.removeEventListener('DOMContentLoaded', start);
  };

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start);
  else start();
  return stop;
}
