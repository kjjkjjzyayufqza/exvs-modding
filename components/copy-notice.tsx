'use client';
import { useEffect } from 'react';
import { site } from '@/lib/author.mjs';
import { copyLines, withCopyNotice } from '@/lib/usage-terms';

const codeSelector = 'figure.shiki, pre';

// The page address on the original site. A saved copy has a local address of its own.
function pagePath() {
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? '';
  return canonical.startsWith(site.url) ? canonical.slice(site.url.length) : '';
}

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Adds the author credit and the terms notice to everything copied from the site: copy buttons and selected text.
export function CopyNotice({ lang }: { lang: string }) {
  useEffect(() => {
    let fromCode = false;
    const onClick = (e: MouseEvent) => {
      fromCode = e.target instanceof Element && e.target.closest(codeSelector) !== null;
    };

    const clipboard = navigator.clipboard as (Clipboard & { writeText: Clipboard['writeText'] }) | undefined;
    const writeText = clipboard?.writeText?.bind(clipboard);
    if (clipboard && writeText) {
      clipboard.writeText = (text: string) => writeText(withCopyNotice(text, lang, pagePath(), fromCode));
    }

    const onCopy = (e: ClipboardEvent) => {
      const active = document.activeElement;
      if (active?.matches('input, textarea, [contenteditable="true"]')) return;
      const selection = document.getSelection();
      if (!selection || selection.isCollapsed || !e.clipboardData) return;
      const text = selection.toString();
      const anchor = selection.anchorNode;
      const inCode = (anchor instanceof Element ? anchor : anchor?.parentElement)?.closest(codeSelector) != null;
      const out = withCopyNotice(text, lang, pagePath(), inCode);
      if (out === text) return;

      const holder = document.createElement('div');
      for (let i = 0; i < selection.rangeCount; i++) holder.append(selection.getRangeAt(i).cloneContents());
      const notice = copyLines(lang, pagePath())
        .map((l) => `<p><strong>${escapeHtml(l)}</strong></p>`)
        .join('');

      e.clipboardData.setData('text/plain', out);
      e.clipboardData.setData('text/html', `${holder.innerHTML}${notice}`);
      e.preventDefault();
    };

    document.addEventListener('click', onClick, true);
    document.addEventListener('copy', onCopy);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('copy', onCopy);
      if (clipboard && writeText) Reflect.deleteProperty(clipboard, 'writeText');
    };
  }, [lang]);

  return null;
}
