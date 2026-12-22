// Existing rune glyphs from the supplied v1.3 project, unchanged.
function runeSym(domain){const s={
 Fury:'<path d="M12 1.5 14.6 7.2A7.4 7.4 0 1 1 9.4 7.2Z"/><circle cx="12" cy="13.4" r="3.1" fill="rgba(0,0,0,.28)"/>',
 Calm:'<path d="M20.5 3.5C11 4 4.8 9.6 4.2 19.8 14.4 19.2 20 13 20.5 3.5Z"/><path d="M5.6 18.4C8.6 13.4 13 8.8 18.6 5.4" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.7" stroke-linecap="round"/>',
 Mind:'<path d="M15.8 3.2a8.6 8.6 0 1 0 5 13.4A10.4 10.4 0 0 1 15.8 3.2Z"/><circle cx="16.6" cy="8.2" r="3" /><path d="M16.6 1.8v2M21.4 3.6l-1.4 1.4M23 8.2h-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
 Body:'<path d="M12 1.8 20.6 8.6 16.8 21.4H7.2L3.4 8.6Z"/><path d="M12 1.8 16.8 21.4M12 1.8 7.2 21.4M3.4 8.6h17.2" fill="none" stroke="rgba(0,0,0,.32)" stroke-width="1.5"/>',
 Chaos:'<path d="M12 1.6 21 6.8v10.4L12 22.4 3 17.2V6.8Z"/><path d="M12 7.2a4.8 4.8 0 1 1-4.8 4.8 3.4 3.4 0 1 0 3.4-3.4 2 2 0 1 1-2 2" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="1.8" stroke-linecap="round"/>',
 Order:'<path d="M12 3.4 15 9.4l7.6-3.2-4.4 6.2 3.4.6-6.2 4.4L12 21.6l-3.4-4.2-6.2-4.4 3.4-.6L1.4 6.2 9 9.4Z"/><path d="M12 8.6 14 12l-2 3.4L10 12Z" fill="rgba(0,0,0,.3)"/>'};
 return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${s[domain]||s.Order}</svg>`}
