/* Gran Ferretería Brasería — Carta JS */

let CARTA = null;

async function init() {
  const res = await fetch('carta.json');
  CARTA = await res.json();
  renderTodo();
  setupNav();
}

function renderTodo() {
  CARTA.secciones.forEach(sec => {
    const el = document.getElementById('grid-' + sec.id);
    if (el) el.innerHTML = sec.platos.map(rowPlato).join('');
  });

  const gm = document.getElementById('grid-menus');
  if (gm) gm.innerHTML = CARTA.menus.map(cardMenu).join('');

  const vw = document.getElementById('vinos-wrap');
  const vn = document.getElementById('vinos-nota');
  if (vw) {
    if (vn && CARTA.vinos.nota) vn.textContent = CARTA.vinos.nota;
    vw.innerHTML = CARTA.vinos.grupos.map(grupoVinos).join('');
  }
}

function rowPlato(p) {
  const tags = [];
  if (p.destacado) tags.push('<span class="tag tag-destacado">⭐ Recomendado</span>');
  if (p.tags.includes('vegetariano')) tags.push('<span class="tag tag-vegetariano">🌱 Vegetariano</span>');
  if (p.tags.includes('vegano'))      tags.push('<span class="tag tag-vegano">🌿 Vegano</span>');

  return `
  <div class="plato-row" onclick='abrirModal(${JSON.stringify(p)})' role="button" tabindex="0"
       onkeydown="if(event.key==='Enter')this.click()">
    <div class="plato-row-left">
      <span class="plato-nombre">${esc(p.nombre)}</span>
      ${p.descripcion ? `<span class="plato-desc">${esc(p.descripcion)}</span>` : ''}
      ${tags.length ? `<div class="plato-tags">${tags.join('')}</div>` : ''}
    </div>
    <span class="plato-precio">${fmt(p.precio)}</span>
  </div>`;
}

function cardMenu(m) {
  return `
  <div class="menu-card">
    <span class="menu-eyebrow">Menú</span>
    <h3 class="menu-nombre">${esc(m.nombre)}</h3>
    <div class="menu-precio">${fmt(m.precio)}</div>
    <p class="menu-subdesc">${esc(m.descripcion)}</p>
    <div class="menu-divider"></div>
    <ul class="menu-items">${m.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    ${m.personas > 1 ? `<p class="menu-personas">Para ${m.personas} personas</p>` : ''}
  </div>`;
}

function grupoVinos(g) {
  const filas = g.vinos.map(v => `
    <tr>
      <td class="vino-nombre-td">${esc(v.nombre)}</td>
      <td class="vino-precio-td">
        Botella <span class="vino-precio-val">${fmt(v.botella)}</span>
        &nbsp;·&nbsp;
        Copa <span class="vino-precio-val">${fmt(v.copa)}</span>
      </td>
    </tr>`).join('');
  return `
  <div class="vino-grupo">
    <h3 class="vino-grupo-title">${esc(g.nombre)}</h3>
    <table class="vino-table"><tbody>${filas}</tbody></table>
  </div>`;
}

function abrirModal(p) {
  const iw = document.getElementById('modal-img-wrap');
  if (p.imagen) {
    iw.innerHTML = `<img src="img/platos/${esc(p.imagen)}" alt="${esc(p.nombre)}" />`;
    iw.classList.remove('empty');
  } else {
    iw.innerHTML = ''; iw.classList.add('empty');
  }
  const tags = [];
  if (p.destacado) tags.push('<span class="tag tag-destacado">⭐ Recomendado</span>');
  if (p.tags.includes('vegetariano')) tags.push('<span class="tag tag-vegetariano">🌱 Vegetariano</span>');
  if (p.tags.includes('vegano'))      tags.push('<span class="tag tag-vegano">🌿 Vegano</span>');
  document.getElementById('modal-tags').innerHTML  = tags.join('');
  document.getElementById('modal-nombre').textContent = p.nombre;
  const d = document.getElementById('modal-desc');
  d.textContent   = p.descripcion || '';
  d.style.display = p.descripcion ? 'block' : 'none';
  document.getElementById('modal-precio').textContent = fmt(p.precio);
  document.getElementById('modal-bg').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function cerrarModal() {
  document.getElementById('modal-bg').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarModal(); });

function setupNav() {
  document.querySelectorAll('.snav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.platos-section').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.snav-btn').forEach(b => b.classList.remove('active'));
      document.getElementById(btn.dataset.target).classList.add('active');
      btn.classList.add('active');
      document.getElementById('carta').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function fmt(n) {
  return Number(n).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}
function esc(s) {
  if (typeof s !== 'string') return '';
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

document.addEventListener('DOMContentLoaded', init);
