'use strict';
const $ = (selector) => document.querySelector(selector);
const input = $('#verb'),
  hint = $('#hint'),
  initial = hint.textContent;
const sheet = $('#sheet'),
  results = $('#results'),
  film = $('#film');
const words = [...document.querySelectorAll('[data-verb]')];
const verbs = words.map((button, index) => ({ ...button.dataset, button, index }));
const dance = verbs.find((v) => v.act === 'film');
const normalize = (text) => text.trim().toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ');
const extra = { verb: 'stay', act: 'stay', note: 'A fermata.' };
let current = dance,
  tapPreview = false,
  cursor = 0,
  matches = [];

// Two voices, one octave. No audio context until an explicit gesture.
let sound,
  audible = false;
const pitches = [293.66, 349.23, 440, 523.25, 587.33, 523.25, 440, 233.08];
function ring(hz, delay = 0) {
  if (!audible) return;
  const start = sound.currentTime + delay;
  for (const ratio of [1, 2.005, 3.01]) {
    const tone = sound.createOscillator(),
      env = sound.createGain();
    tone.frequency.value = hz * ratio;
    env.gain.setValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(0.065 / ratio ** 2, start + 0.023);
    env.gain.exponentialRampToValueAtTime(0.0001, start + 2 / ratio);
    tone.connect(env).connect(sound.destination);
    tone.start(start);
    tone.stop(start + 2.1);
  }
}
$('#sound').onclick = async () => {
  try {
    sound ??= new AudioContext();
    if (!audible) {
      await sound.resume();
      audible = true;
      ring(293.66);
      ring(233.08, 0.36);
    } else {
      audible = false;
      await sound.close();
      sound = null;
    }
    $('#sound').setAttribute('aria-pressed', String(audible));
    $('#sound b').textContent = audible ? 'on' : 'off';
  } catch {
    hint.textContent = 'Sound is unavailable in this browser.';
  }
};
for (let i = 0; i < 90; i++) {
  const spark = document.createElement('i');
  spark.style.cssText = `top:${Math.random() * 100}%;left:${Math.random() * 100}%;animation-delay:-${Math.random() * 12}s;animation-duration:${3 + Math.random() * 5}s`;
  $('#stars').append(spark);
}
function label(item) {
  words.forEach((w) => w.classList.toggle('lit', item?.button === w));
  $('#orbit').style.transform = `rotate(${item?.button ? (item.index - 3.5) * 4 : 0}deg)`;
  $('#go').setAttribute('aria-label', 'Ask Quill to ' + (item?.verb || input.value || 'dance'));
}
function resizeWord() {
  const n = input.value.length;
  input.style.fontSize = n > 7 ? `max(19px,${Math.max(4, 69 / n)}cqw)` : '';
}
function preview(item) {
  if (item !== current || !item.button?.classList.contains('lit')) ring(pitches[item.index] || 293.66);
  current = item;
  input.value = item.verb;
  resizeWord();
  label(item);
  hint.textContent = item.note;
  results.hidden = true;
}
function reset() {
  input.value = '';
  resizeWord();
  label();
  current = dance;
  hint.textContent = initial;
  results.hidden = true;
}
function openSheet(id, tag, title) {
  for (const key of ['menu', 'film', 'press', 'play', 'stay']) $('#' + key).hidden = key !== id;
  $('#eyebrow').textContent = tag;
  $('#heading').textContent = title;
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
  $('#close').focus({ preventScroll: true });
}
function perform(item) {
  if (!item) return;
  results.hidden = true;
  if (item.url) {
    location.assign('https://askquill.to/' + item.url);
    return;
  }
  switch (item.act) {
    case 'film':
      openSheet('film', 'Dancing Machines · 00:14', 'Second Light');
      film.currentTime = 0;
      film.play().catch(() => {});
      break;
    case 'press':
      openSheet(
        'press',
        'Pressed Release 429 · Satire',
        'Woman Exhausts Entire Cast of One-Woman Show During Dress Rehearsal',
      );
      break;
    case 'play':
      openSheet('play', 'Automn & Fletcher Quill · Your turn', 'Twins Rising');
      break;
    case 'stay':
      openSheet('stay', 'House of the Surrendered Quill', 'Stay.');
      break;
  }
}
for (const item of verbs) {
  const b = item.button;
  b.setAttribute('aria-label', `${b.textContent} — Ask Quill to ${item.verb}`);
  b.onpointerenter = (e) => {
    if (e.pointerType === 'mouse' && document.activeElement !== input && !sheet.open) preview(item);
  };
  b.onpointerdown = (e) => {
    tapPreview = e.pointerType === 'touch' && !(item === current && item.button.classList.contains('lit'));
  };
  b.onfocus = () => {
    if (b.matches(':focus-visible')) preview(item);
  };
  b.onclick = (e) => {
    if (e.detail && tapPreview) {
      tapPreview = false;
      preview(item);
      return;
    }
    preview(item);
    perform(item);
  };
  const row = document.createElement('button'),
    source = document.createElement('span');
  source.textContent = b.parentElement.querySelector('h2').textContent + ' · ' + b.textContent;
  row.append(item.verb, source);
  row.onclick = () => {
    preview(item);
    perform(item);
  };
  $('#menu').append(row);
}
$('#mark').onclick = () => perform(dance);
$('#index').onclick = () => openSheet('menu', 'Automn & Fletcher · Index', 'Ask Quill to …');
$('#close').onclick = () => sheet.close();
sheet.onclick = (e) => {
  if (e.target === sheet) sheet.close();
};
sheet.onclose = () => {
  film.pause();
};
input.onfocus = () => input.select();
input.oninput = () => {
  const value = normalize(input.value);
  resizeWord();
  cursor = 0;
  results.replaceChildren();
  if (!value) {
    reset();
    return;
  }
  matches = [...verbs, extra].filter((v) => v.verb.startsWith(value));
  current = matches.find((v) => v.verb === value) || matches[0];
  label(current);
  hint.textContent = current?.note || 'No such verb yet. Try the index.';
  results.hidden = !current || current.verb === value;
  if (results.hidden) return;
  matches.forEach((v, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = v.verb;
    b.classList.toggle('on', i === 0);
    b.onclick = () => {
      preview(v);
      perform(v);
    };
    results.append(b);
  });
};
input.onkeydown = (e) => {
  if (e.key === 'Escape') {
    reset();
    input.blur();
  }
  if (!results.hidden && ['ArrowDown', 'ArrowUp'].includes(e.key)) {
    e.preventDefault();
    cursor = (cursor + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
    [...results.children].forEach((b, i) => b.classList.toggle('on', i === cursor));
    current = matches[cursor];
    label(current);
    hint.textContent = current.verb + ' · ' + current.note;
    results.children[cursor].scrollIntoView({ block: 'nearest' });
  }
};
$('#ask').onsubmit = (e) => {
  e.preventDefault();
  if (!current) {
    openSheet('menu', 'That verb is unwritten · Try one of these', 'Ask Quill to …');
    return;
  }
  preview(current);
  perform(current);
};
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('#ask')) results.hidden = true;
});
// The floor is the third thing. No coordinates leave this document.
const glass = $('#glass');
let last;
function plot(x, y) {
  if (glass.childElementCount > 396) clearSky();
  function add(name, attributes) {
    const el = document.createElementNS(glass.namespaceURI, name);
    for (const [k, v] of Object.entries(attributes)) el.setAttribute(k, v);
    glass.append(el);
  }
  for (const mirror of [false, true]) {
    const xt = (a) => (mirror ? 600 - a : a);
    const cls = mirror ? 'reply' : 'call';
    const color = xt(x) < 300 ? '#96e4ef' : '#ffadca';
    if (last)
      add('line', { x1: xt(last.x), y1: last.y, x2: xt(x), y2: y, stroke: color, class: cls, opacity: 0.65 });
    add('path', {
      transform: `translate(${xt(x)} ${y})`,
      class: cls,
      d: 'M0-12Q1-1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12',
      fill: color,
      color,
    });
  }
  const n = Math.min(7, Math.max(0, Math.floor(x / 75)));
  last = { x, y };
  ring(pitches[n] * (y < 150 ? 2 : 1));
  ring(pitches[7 - n] * (y < 150 ? 2 : 1), 0.37);
}
function clearSky() {
  last = null;
  glass.replaceChildren();
}
$('#clear').onclick = clearSky;
glass.onclick = (e) => {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(glass.getScreenCTM().inverse());
  plot(p.x, p.y);
};
glass.onkeydown = (e) => {
  if (['Enter', ' '].includes(e.key)) {
    e.preventDefault();
    plot(15 + Math.random() * 570, 15 + Math.random() * 280);
  }
};
