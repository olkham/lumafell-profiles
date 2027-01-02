import { select } from './profiles.js';
import { listProfiles, fetchCube, preview } from './source.js';

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const grid = $('#grid'), dialog = $('#viewer'), size = 12;
let all = [], filtered = [], page = 0, current = 0, category = '';
let source, photoRequest = 0, detailRequest = 0;
let strength = 100, original = false;

function sync() {
  document.documentElement.style.setProperty('--strength', original ? 0 : strength / 100);
  document.documentElement.style.setProperty('--amount', strength + '%');
  for (const input of $$('.strength')) {
    input.value = strength;
    input.setAttribute('aria-valuetext', strength + '%');
  }
  for (const label of $$('output')) label.textContent = strength + '%';
  for (const button of $$('.compare')) button.setAttribute('aria-pressed', original);
}

sync();
for (const input of $$('.strength')) input.ondblclick = () => {
  strength = 100;
  original = false;
  sync();
};
for (const input of $$('.strength')) input.oninput = () => {
  strength = Number(input.value);
  original = false;
  sync();
};
for (const button of $$('.compare')) button.onclick = () => {
  original = !original;
  sync();
};

function sample(img, maximum) {
  const ratio = Math.min(1, maximum / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(img.naturalWidth * ratio));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * ratio));
  const ctx = canvas.getContext('2d', { alpha: false });
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

function draw(canvas, image) {
  canvas.width = image.width;
  canvas.height = image.height;
  canvas.getContext('2d').putImageData(image, 0, 0);
}

async function photo(button, file) {
  const seq = ++photoRequest;
  const url = file ? URL.createObjectURL(file) : button.querySelector('img').src;
  $('#notice').textContent = '';
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (seq !== photoRequest) return;
    source = { small: sample(img, 480), large: sample(img, 1600) };
    grid.dataset.photo = button.dataset.photo || 'custom';
    for (const control of $$('[data-photo], #pick')) control.setAttribute('aria-pressed', control === button);
    original = false;
    sync();
    if (all.length) showPage();
  } catch {
    if (seq === photoRequest) $('#notice').textContent = 'Could not read this photo. Try a smaller JPEG, PNG or WebP.';
  } finally {
    if (file) URL.revokeObjectURL(url);
  }
}

for (const button of $$('[data-photo]')) {
  button.title = button.textContent.trim();
  button.setAttribute('aria-label', button.title);
  button.onclick = () => photo(button);
}
$('#pick').onclick = () => $('#file').click();
$('#file').onchange = event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (!['image/jpeg', 'image/webp', 'image/png'].includes(file.type)) {
    $('#notice').textContent = 'Choose a JPEG, PNG or WebP. For RAW photos, export a JPEG first.';
    return;
  }
  photo($('#pick'), file);
};

async function download(item, button) {
  const error = dialog.open ? $('#saveError') : $('#notice');
  error.textContent = '';
  button.disabled = true;
  try {
    const blob = await fetchCube(item);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = item.path.split('/').pop();
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  } catch {
    error.textContent = 'Download failed. Check your connection and try again.';
  } finally {
    button.disabled = false;
  }
}

// Load only visible cards, keeping a small queue when people scroll or filter.
const tasks = new Map();
let busy = 0;
function pump() {
  if (busy >= 3) return;
  for (const [card, run] of tasks) {
    const rect = card.getBoundingClientRect();
    if (rect.bottom < -90 || rect.top > innerHeight + 90) continue;
    tasks.delete(card);
    busy++;
    run().finally(() => { busy--; pump(); });
    if (busy >= 3) break;
  }
}
addEventListener('scroll', pump, { passive: true });
addEventListener('resize', pump);

function card(item, index) {
  const article = $('#card').content.firstElementChild.cloneNode(true);
  const tile = article.querySelector('.tile');
  const save = article.querySelector('.download');
  const message = article.querySelector('.message');
  const [before, after] = tile.querySelectorAll('canvas');
  const small = source.small;
  article.querySelector('.name').textContent = item.name;
  article.querySelector('.sub').textContent = item.category;
  tile.setAttribute('aria-label', 'Preview ' + item.name + ', ' + item.category);
  save.title = 'Download ' + item.name + '.cube';
  save.setAttribute('aria-label', save.title);
  save.onclick = () => download(item, save);
  tile.onclick = () => openDetail(index);
  message.textContent = 'Loading…';
  draw(before, small);
  tasks.set(article, async () => {
    try {
      const result = await preview(item, small);
      if (!article.isConnected) return;
      draw(after, result);
      message.textContent = '';
    } catch {
      message.textContent = 'Preview unavailable. Select to retry.';
    }
  });
  return article;
}

function showPage() {
  tasks.clear();
  const start = page * size, end = Math.min(start + size, filtered.length);
  const pages = Math.ceil(filtered.length / size);
  $('#empty').hidden = filtered.length !== 0;
  $('#count').textContent = filtered.length
    ? (start+1) + '–' + end + ' of ' + filtered.length + (filtered.length === 1 ? ' profile' : ' profiles')
    : '0 profiles';
  $('.pages').hidden = pages < 2;
  $('#page').textContent = 'Page ' + (page+1) + ' of ' + pages;
  $('#back').disabled = page === 0;
  $('#forward').disabled = page+1 >= pages;
  if (source) {
    grid.textContent = '';
    grid.append(...filtered.slice(start, end).map((item, i) => card(item, start+i)));
    pump();
  }
}

function showCategories() {
  const counts = new Map([['', all.length]]);
  for (const item of all) counts.set(item.category, (counts.get(item.category) || 0) + 1);
  for (const [key, count] of counts) {
    const button = document.createElement('button');
    const label = document.createElement('span');
    label.textContent = key || 'All profiles';
    const number = document.createElement('span');
    number.textContent = count;
    number.className = 'total';
    button.dataset.category = key;
    button.append(label, number);
    button.onclick = () => {
      category = key;
      filter();
      // Reveal the selected chip on a narrow screen, keeping the rail independent on desktop.
      if (matchMedia('(max-width: 920px)').matches) {
        button.scrollIntoView({ inline: 'nearest', block: 'nearest' });
      } else {
        window.scrollTo(0, 0);
      }
    };
    $('#categories').append(button);
  }
}

function filter() {
  for (const button of $$('#categories button')) {
    button.setAttribute('aria-pressed', button.dataset.category === category);
  }
  filtered = select(all, category, $('#search').value);
  page = 0;
  showPage();
}
$('#search').oninput = filter;
$('#reset').onclick = () => {
  category = $('#search').value = '';
  $('#categories').scrollLeft = 0;
  filter();
  $('#search').focus();
};
function flip(step) {
  page += step;
  showPage();
  $('.toolbar').scrollIntoView({ block: 'start' });
  grid.querySelector('button')?.focus({ preventScroll: true });
  pump();
}
$('#back').onclick = () => flip(-1);
$('#forward').onclick = () => flip(1);

async function openDetail(index) {
  const seq = ++detailRequest;
  current = (index + filtered.length) % filtered.length;
  const item = filtered[current], input = source.large;
  $('#title').textContent = item.name;
  $('#group').textContent = item.category;
  $('#number').textContent = (current+1) + ' / ' + filtered.length;
  $('#prev').disabled = $('#next').disabled = filtered.length === 1;
  $('#save').onclick = () => download(item, $('#save'));
  $('#saveError').textContent = '';
  $('#stage .message').textContent = 'Loading…';
  $('#stage').setAttribute('aria-label', item.name + ' preview');
  draw($('#before'), input);
  $('#after').width = input.width;
  $('#after').height = input.height;
  if (!dialog.open) {
    document.body.classList.add('modal');
    dialog.showModal();
  }
  try {
    const result = await preview(item, input);
    if (seq !== detailRequest) return;
    draw($('#after'), result);
    $('#stage .message').textContent = '';
  } catch {
    if (seq === detailRequest) $('#stage .message').textContent = 'This profile could not be loaded.';
  }
}

$('#prev').onclick = () => openDetail(current-1);
$('#next').onclick = () => openDetail(current+1);
$('#close').onclick = () => dialog.close();
dialog.onkeydown = event => {
  if (event.target.matches('input')) return;
  if (event.key === 'ArrowLeft') $('#prev').click();
  if (event.key === 'ArrowRight') $('#next').click();
};
dialog.onclose = () => {
  detailRequest++;
  document.body.classList.remove('modal');
  original = false;
  sync();
  for (const canvas of $$('#stage canvas')) canvas.width = canvas.height = 1;
};

async function start() {
  const initial = photo($('[data-photo][aria-pressed=true]'));
  try {
    const result = await listProfiles();
    await initial;
    all = result.items;
    if (result.fallback) $('#status').textContent = 'Showing the saved profile list. Refresh later for recent additions.';
    showCategories();
    filter();
  } catch {
    $('#count').textContent = 'Profiles unavailable';
    $('#status').textContent = 'The catalogue could not be loaded. Check your connection and refresh.';
  }
}
start();
