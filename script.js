
// ─── DATA ───
const photos = [
  { id:1,  title:"Morning Mist",         sub:"Highlands, Scotland",       cat:"nature",       filter:"cool",  color:"#2d4a3e",
    src:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=960&q=80" },
  { id:2,  title:"Golden Hour",          sub:"Sahara Desert",             cat:"nature",       filter:"warm",  color:"#5c3d1a",
    src:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=960&q=80" },
  { id:3,  title:"Glass Towers",         sub:"Chicago, Illinois",         cat:"architecture", filter:"cool",  color:"#1a2a3d",
    src:"https://images.unsplash.com/photo-1486325212027-8081e485255e?w=960&q=80" },
  { id:4,  title:"Colour Burst",         sub:"Digital Art Series",        cat:"abstract",     filter:"vivid", color:"#3d1a3d",
    src:"https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=960&q=80" },
  { id:5,  title:"Quiet Portrait",       sub:"Studio, Amsterdam",         cat:"portrait",     filter:"mono",  color:"#2a2a2a",
    src:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=960&q=80" },
  { id:6,  title:"Ancient Arches",       sub:"Alhambra, Spain",           cat:"architecture", filter:"warm",  color:"#3d2a1a",
    src:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=960&q=80" },
  { id:7,  title:"Aurora Borealis",      sub:"Tromsø, Norway",            cat:"nature",       filter:"cool",  color:"#0d1a2d",
    src:"https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=960&q=80" },
  { id:8,  title:"Liquid Flow",          sub:"Abstract Series No.8",      cat:"abstract",     filter:"vivid", color:"#1a1a3d",
    src:"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=960&q=80" },
  { id:9,  title:"Garden Symmetry",      sub:"Versailles, France",        cat:"architecture", filter:"cool",  color:"#1a2d1a",
    src:"https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=960&q=80" },
  { id:10, title:"Unguarded Moment",     sub:"Havana, Cuba",              cat:"portrait",     filter:"warm",  color:"#3d1a1a",
    src:"https://images.unsplash.com/photo-1554151228-14d9def656e4?w=960&q=80" },
  { id:11, title:"Forest Cathedral",     sub:"Olympic NP, Washington",    cat:"nature",       filter:"cool",  color:"#0d1a0d",
    src:"https://images.unsplash.com/photo-1448375240586-882707db888b?w=960&q=80" },
  { id:12, title:"Geometric Mind",       sub:"Installation Art, Berlin",  cat:"abstract",     filter:"mono",  color:"#1a1a1a",
    src:"https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
];

// ─── STATE ───
let currentCat = 'all';
let lbIndex = 0;
let lbActive = false;
let lbFilter = 'none';
let visiblePhotos = [...photos];

// ─── RENDER GALLERY ───
function renderGallery() {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';

  visiblePhotos = currentCat === 'all' ? [...photos] : photos.filter(p => p.cat === currentCat);

  document.getElementById('countBar').textContent =
    `Showing ${visiblePhotos.length} of ${photos.length} photos`;

  const empty = document.getElementById('emptyState');
  if (!visiblePhotos.length) {
    empty.classList.add('show'); return;
  }
  empty.classList.remove('show');

  visiblePhotos.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.filter = p.filter;
    card.innerHTML = `
      <div class="card-img-wrap">
        <img class="card-img loading" src="${p.src}" alt="${p.title}" loading="lazy">
        <span class="card-badge">${p.cat}</span>
        <div class="card-action">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 14 14">
            <path d="M2 2h4M2 2v4M12 2H8M12 2v4M2 12h4M2 12v-4M12 12H8M12 12v-4"/>
          </svg>
        </div>
        <div class="card-info">
          <div class="card-title">${p.title}</div>
          <div class="card-sub">${p.sub}</div>
        </div>
      </div>
    `;
    card.querySelector('.card-img').onload = function() { this.classList.remove('loading'); };
    card.addEventListener('click', () => openLightbox(i));
    gallery.appendChild(card);
  });

  renderThumbs();
}

// ─── THUMBS ───
function renderThumbs() {
  const strip = document.getElementById('lb-thumbs');
  strip.innerHTML = '';
  visiblePhotos.forEach((p, i) => {
    const img = document.createElement('img');
    img.className = 'lb-thumb' + (i === lbIndex ? ' active' : '');
    img.src = p.src.replace('w=960', 'w=120');
    img.alt = p.title;
    img.addEventListener('click', () => navigateLightbox(i));
    strip.appendChild(img);
  });
}

// ─── LIGHTBOX ───
function openLightbox(index) {
  lbIndex = index;
  lbActive = true;
  lbFilter = 'none';
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
  document.querySelectorAll('.lb-filter-opt').forEach(b => b.classList.toggle('active', b.dataset.f === 'none'));
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
  lbActive = false;
}

function navigateLightbox(idx) {
  lbIndex = (idx + visiblePhotos.length) % visiblePhotos.length;
  lbFilter = 'none';
  document.querySelectorAll('.lb-filter-opt').forEach(b => b.classList.toggle('active', b.dataset.f === 'none'));
  updateLightbox();
}

function updateLightbox() {
  const p = visiblePhotos[lbIndex];
  const img = document.getElementById('lb-img');
  img.src = p.src;
  img.alt = p.title;
  img.className = `lb-img-filtered-${lbFilter}`;
  document.getElementById('lb-title').textContent = p.title;
  document.getElementById('lb-counter').textContent = `${lbIndex + 1} / ${visiblePhotos.length}`;
  document.querySelectorAll('.lb-thumb').forEach((t,i) => t.classList.toggle('active', i === lbIndex));
  const activeThumb = document.querySelector('.lb-thumb.active');
  if (activeThumb) activeThumb.scrollIntoView({ inline: 'center', behavior: 'smooth' });
}

// ─── EVENTS ───
document.getElementById('filterGroup').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentCat = btn.dataset.cat;
  renderGallery();
});

document.getElementById('lb-prev').addEventListener('click', e => { e.stopPropagation(); navigateLightbox(lbIndex - 1); });
document.getElementById('lb-next').addEventListener('click', e => { e.stopPropagation(); navigateLightbox(lbIndex + 1); });
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbBackdrop').addEventListener('click', closeLightbox);

document.querySelectorAll('.lb-filter-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    lbFilter = btn.dataset.f;
    document.querySelectorAll('.lb-filter-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('lb-img').className = `lb-img-filtered-${lbFilter}`;
  });
});

// keyboard nav
document.addEventListener('keydown', e => {
  if (!lbActive) return;
  if (e.key === 'ArrowRight') navigateLightbox(lbIndex + 1);
  if (e.key === 'ArrowLeft')  navigateLightbox(lbIndex - 1);
  if (e.key === 'Escape')     closeLightbox();
});

// view toggle
document.getElementById('gridViewBtn').addEventListener('click', () => {
  document.getElementById('gallery').classList.remove('list-view');
  document.getElementById('gridViewBtn').classList.add('active');
  document.getElementById('listViewBtn').classList.remove('active');
});

document.getElementById('listViewBtn').addEventListener('click', () => {
  document.getElementById('gallery').classList.add('list-view');
  document.getElementById('listViewBtn').classList.add('active');
  document.getElementById('gridViewBtn').classList.remove('active');
});

// touch swipe for lightbox
let touchX = null;
document.getElementById('lightbox').addEventListener('touchstart', e => { touchX = e.touches[0].clientX; });
document.getElementById('lightbox').addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) navigateLightbox(dx > 0 ? lbIndex - 1 : lbIndex + 1);
  touchX = null;
});

// ─── INIT ───
renderGallery();
