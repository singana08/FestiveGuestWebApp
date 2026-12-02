import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Globe, Plus } from 'lucide-react';
import { CITY_COORDS } from './posts/cityCoords';
import { useLanguage } from '../i18n/LanguageContext';
import '../styles/CityPicker.css';

// Telugu states first: the site's own region. A city the map doesn't know goes under "More cities".
const STATE_ORDER = ['Andhra Pradesh', 'Telangana', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Maharashtra'];
const LABELS = {
  en: { anywhere: 'Anywhere', mine: 'Your places', here: 'Hosts here now', more: 'More cities', use: 'Use “{city}”', none: 'Not on our list yet; you can still use it.', count: '{n} hosts here', states: {} },
  te: {
    anywhere: 'ఎక్కడైనా', mine: 'మీ ఊళ్లు', here: 'ఇప్పుడు హోస్ట్‌లు ఉన్న ఊళ్లు', more: 'ఇతర నగరాలు', use: '“{city}” వాడండి', none: 'ఇది మా జాబితాలో ఇంకా లేదు; అయినా వాడవచ్చు.', count: 'ఇక్కడ {n} హోస్ట్‌లు',
    states: { 'Andhra Pradesh': 'ఆంధ్రప్రదేశ్', Telangana: 'తెలంగాణ', Karnataka: 'కర్ణాటక', 'Tamil Nadu': 'తమిళనాడు', Kerala: 'కేరళ', Maharashtra: 'మహారాష్ట్ర' },
  },
};
const norm = (s) => s.trim().toLowerCase();

/**
 * A city box whose suggestions are chips, in a panel under it (the browser's own list for a typed box can't be
 * styled and opens wherever it likes). Empty: "Anywhere", your own places (`mine`: favourites, then recent), the cities
 * with hosts now (busiest first, with how many), then every city by state, in a panel that scrolls. Typing filters the chips, and a city that isn't listed can still
 * be used as typed. Keyboard: Down from the box into the chips, arrows between them, Escape back to the box.
 */
export default function CityPicker({ value, onChange, cities, counts = {}, mine = [], placeholder, ariaLabel, inputClassName, id }) {
  const { language } = useLanguage();
  const labels = LABELS[language === 'te' ? 'te' : 'en'];
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const listId = useId();
  const q = norm(value || '');

  const groups = useMemo(() => {
    if (q) {
      const hits = cities.filter((ci) => norm(ci).includes(q))
        .sort((a, b) => Number(!norm(a).startsWith(q)) - Number(!norm(b).startsWith(q)) || (counts[b] || 0) - (counts[a] || 0) || a.localeCompare(b));
      return [{ key: 'hits', cities: hits }];
    }
    const own = new Set(mine.map(norm));
    const here = cities.filter((ci) => counts[ci] && !own.has(norm(ci))).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
    const byState = {};
    for (const ci of cities) {
      if (counts[ci] || own.has(norm(ci))) continue;
      const st = CITY_COORDS[ci]?.[2] || 'more';
      (byState[st] = byState[st] || []).push(ci);
    }
    const states = Object.keys(byState).sort((a, b) => (STATE_ORDER.indexOf(a) + 1 || 99) - (STATE_ORDER.indexOf(b) + 1 || 99));
    return [
      ...(mine.length ? [{ key: 'mine', title: labels.mine, cities: mine }] : []),
      ...(here.length ? [{ key: 'here', title: labels.here, cities: here }] : []),
      ...states.map((st) => ({ key: st, title: st === 'more' ? labels.more : labels.states[st] || st, cities: byState[st] })),
    ];
  }, [q, cities, counts, mine, labels]);

  const exact = q && cities.some((ci) => norm(ci) === q);

  // close on a press anywhere else
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  // Fit the panel to the room under the box, above a phone's tab bar; with too little room, bring the box up first.
  useLayoutEffect(() => {
    const panel = panelRef.current; const input = inputRef.current;
    if (!open || !panel || !input) return;
    const room = () => {
      const tabs = document.querySelector('.sn-tabs')?.getBoundingClientRect();
      const floor = tabs && tabs.height && tabs.top < window.innerHeight ? tabs.top : window.innerHeight;
      return floor - input.getBoundingClientRect().bottom - 14;
    };
    if (room() < 240 && window.innerWidth <= 768) window.scrollBy(0, input.getBoundingClientRect().top - 80);
    const zoom = input.getBoundingClientRect().width / input.offsetWidth || 1; // desktop pages are drawn zoomed
    panel.style.maxHeight = `min(22rem, ${Math.max(180, room() / zoom)}px)`;
  }, [open]);

  // focus goes back to the box first (focusing it opens the panel), then the panel closes
  const close = () => { inputRef.current?.focus(); setOpen(false); };
  const pick = (city) => { onChange(city); close(); };
  const chips = () => [...(panelRef.current?.querySelectorAll('button') || [])];
  const move = (from, step) => {
    const all = chips(); const i = all.indexOf(from) + step;
    if (i < 0) inputRef.current?.focus(); else all[Math.min(i, all.length - 1)]?.focus();
  };
  const onChipKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(e.currentTarget, 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(e.currentTarget, -1); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
  };
  const chip = (city, opts = {}) => {
    const on = !opts.use && norm(city) === q;
    return (
      <button key={opts.key || city} type="button" role="option" aria-selected={on}
        className={`cp-chip${opts.use ? ' cp-chip--use' : ''}${on ? ' is-on' : ''}`} onClick={() => pick(city)} onKeyDown={onChipKey}>
        {opts.icon}{opts.text || city}
        {!opts.use && counts[city] > 0 && <span className="cp-count" aria-label={labels.count.replace('{n}', counts[city])}>{counts[city]}</span>}
      </button>
    );
  };

  return (
    <div ref={wrapRef} className={`cp${open ? ' is-open' : ''}`} onBlur={(e) => { if (!wrapRef.current?.contains(e.relatedTarget)) setOpen(false); }}>
      <input
        ref={inputRef}
        id={id}
        className={inputClassName}
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onChange={(e) => { onChange(e.target.value); setOpen(true); }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); requestAnimationFrame(() => chips()[0]?.focus()); }
          else if (e.key === 'Escape' || e.key === 'Enter') setOpen(false);
        }}
      />
      {open && (
        <div ref={panelRef} id={listId} className="cp-panel" role="listbox" aria-label={ariaLabel}>
          {!q && <div className="cp-row">{chip('', { key: 'anywhere', text: labels.anywhere, icon: <Globe size={15} aria-hidden="true" /> })}</div>}
          {groups.filter((g) => g.cities.length).map((g) => (
            <div key={g.key} className="cp-group" role="group" aria-label={g.title || ariaLabel}>
              {g.title && <p className="cp-title">{g.title}</p>}
              <div className="cp-row">{g.cities.map((ci) => chip(ci))}</div>
            </div>
          ))}
          {q && !exact && (
            <div className="cp-row cp-row--use">
              {chip(value.trim(), { key: 'use', use: true, text: labels.use.replace('{city}', value.trim()), icon: <Plus size={15} aria-hidden="true" /> })}
            </div>
          )}
          {q && !groups[0].cities.length && <p className="cp-none">{labels.none}</p>}
        </div>
      )}
    </div>
  );
}
