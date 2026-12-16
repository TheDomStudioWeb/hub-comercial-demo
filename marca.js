/* =====================================================================
   Hub Comercial · demo neutra — marca y personalización
   Se carga primero en todas las páginas. Define:
   - la dirección del backend de la demo (planilla con datos inventados);
   - la paleta de colores (4 opciones) y el nombre de la agencia que se ve en pantalla;
   - el panel «Personalizar» (en el perfil del inicio) para mostrarle al dueño cómo quedaría con su marca.
   Atajos para una reunión: index.html?marca=Nombre%20Agencia&paleta=verde
   Desarrollado por The DOM Studio Web · WhatsApp 261-3431216 · thedomstudioweb@gmail.com
   ===================================================================== */
(function () {
  'use strict';
  // Backend de la demo (Apps Script de la planilla «Hub Comercial · demo»). Se completa al implementarlo.
  var BACKEND_DEMO = 'https://script.google.com/macros/s/AKfycbxVtZj71dUoqhpS_SeaGjkCTBVnAMaUCZ2QKUOnC8XfAxRCdLdScYu9hQ0-bvWFsLkHcw/exec';
  var NOMBRE_BASE = 'Tu Agencia';
  var PALETAS = {
    azul:    { nombre: 'Azul',    color: '#2563EB' },
    verde:   { nombre: 'Verde',   color: '#059669' },
    violeta: { nombre: 'Violeta', color: '#7C3AED' },
    naranja: { nombre: 'Naranja', color: '#EA580C' },
    // Combinaciones celeste fuerte + blanco + negro: además del color, fijan el fondo
    'celeste-noche': { nombre: 'Celeste noche', color: '#00A8E8', fondo: '#050506', tema: 'dark' },
    'celeste-dia':   { nombre: 'Celeste día',   color: '#0099D8', fondo: '#FFFFFF', tema: 'light' },
    'blanco-negro':  { nombre: 'Blanco y negro', color: '#F5F5F5', fondo: '#000000', tema: 'dark', detalle: '#38BDF8' }
  };
  var lee = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var guarda = function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };

  // Atajos por la dirección (?marca=…&paleta=…&backend=…): quedan guardados en este teléfono
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('marca')) guarda('hd_marca', q.get('marca').slice(0, 40));
    if (q.get('paleta') && PALETAS[q.get('paleta')]) guarda('hd_paleta', q.get('paleta'));
    if (q.get('backend') && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(q.get('backend'))) guarda('hd_script_url', q.get('backend'));
  } catch (e) {}

  window.HUB_SCRIPT_URL = lee('hd_script_url') || BACKEND_DEMO;
  // Raíz del sitio de la demo (para armar enlaces que se comparten: tarjetas, pases, verificación)
  try { window.HUB_BASE = new URL('.', document.currentScript.src).href; } catch (e) { window.HUB_BASE = './'; }
  var paleta = PALETAS[lee('hd_paleta')] ? lee('hd_paleta') : 'azul';
  var nombre = (lee('hd_marca') || NOMBRE_BASE).trim() || NOMBRE_BASE;
  document.documentElement.setAttribute('data-paleta', paleta);
  if (PALETAS[paleta].tema) document.documentElement.setAttribute('data-theme', PALETAS[paleta].tema);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta && PALETAS[paleta].fondo) meta.setAttribute('content', PALETAS[paleta].fondo);

  /* ── Nombre en pantalla: «Tu Agencia» (y cualquier «X5» que quede en un texto) pasa a ser el nombre elegido ── */
  var RX = /Tu Agencia|TU AGENCIA|(?<!BMW\s)\bX5\b(?![-\w])/g;
  var cambia = function (s) {
    return s.replace(RX, function (m) { return m === 'TU AGENCIA' ? nombre.toUpperCase() : nombre; });
  };
  var SALTEAR = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, NOSCRIPT: 1, CODE: 1 };
  function pasar(nodo) {
    if (!nodo) return;
    if (nodo.nodeType === 3) {
      var v = nodo.nodeValue;
      if (v && (v.indexOf('X5') >= 0 || v.indexOf('Tu Agencia') >= 0 || v.indexOf('TU AGENCIA') >= 0)) {
        var n = cambia(v); if (n !== v) nodo.nodeValue = n;
      }
      return;
    }
    if (nodo.nodeType !== 1 || SALTEAR[nodo.nodeName] || (nodo.closest && nodo.closest('[data-sin-marca]'))) return;
    ['title', 'placeholder', 'aria-label', 'alt'].forEach(function (a) {
      var v = nodo.getAttribute && nodo.getAttribute(a);
      if (v && /X5|Tu Agencia/.test(v)) { var n = cambia(v); if (n !== v) nodo.setAttribute(a, n); }
    });
    for (var c = nodo.firstChild; c; c = c.nextSibling) pasar(c);
  }
  function titulo() { var t = document.title, n = cambia(t); if (n !== t) document.title = n; }

  /* El logo neutro no lleva texto: al lado se muestra el nombre elegido (inicio, menú lateral y pantalla de ingreso) */
  function rotular(raiz) {
    (raiz.querySelectorAll ? raiz.querySelectorAll('img.logo') : []).forEach(function (img) {
      if (img.dataset.hdRotulo || img.closest('.x5-top') || img.closest('.x5-side-logo')) return;
      img.dataset.hdRotulo = '1';
      var r = document.createElement('span');
      r.className = 'hd-rotulo'; r.textContent = nombre;
      r.style.cssText = 'display:inline-block;vertical-align:middle;margin-left:10px;font-weight:800;font-size:1rem;letter-spacing:.02em;color:inherit;max-width:180px;line-height:1.15';
      img.style.display = 'inline-block'; img.style.verticalAlign = 'middle';
      img.insertAdjacentElement('afterend', r);
    });
  }

  function arrancar() {
    pasar(document.body); titulo(); rotular(document);
    new MutationObserver(function (cambios) {
      cambios.forEach(function (c) {
        if (c.type === 'characterData') pasar(c.target);
        else c.addedNodes.forEach(function (n) { pasar(n); if (n.nodeType === 1) rotular(n.parentNode || n); });
      });
      titulo();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    var tituloEl = document.querySelector('title');
    if (tituloEl) new MutationObserver(titulo).observe(tituloEl, { childList: true, characterData: true, subtree: true });
    if (meta) meta.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#14161a');
    ponerPanel();
  }

  /* ── Panel «Personalizar»: dentro del perfil del inicio ── */
  function ponerPanel() {
    var dlg = document.getElementById('perfil');
    if (!dlg || document.getElementById('hd-personalizar')) return;
    var caja = document.createElement('div');
    caja.id = 'hd-personalizar';
    caja.setAttribute('data-sin-marca', '');
    caja.style.cssText = 'margin:4px 0 14px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--surface-2)';
    caja.innerHTML = '<div style="font-size:.72rem;font-weight:800;letter-spacing:.08em;color:var(--muted);margin-bottom:8px">PERSONALIZAR (DEMO)</div>' +
      '<label style="display:block;font-size:.8rem;color:var(--muted);margin-bottom:4px" for="hd-nombre">Nombre de la agencia</label>' +
      '<input id="hd-nombre" maxlength="40" autocomplete="off" style="width:100%;margin-bottom:10px">' +
      '<div style="font-size:.8rem;color:var(--muted);margin-bottom:6px">Color de la marca</div>' +
      '<div id="hd-paletas" role="radiogroup" aria-label="Color de la marca" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px"></div>';
    var antes = dlg.querySelector('#btn-tarjeta') || dlg.querySelector('.btn');
    dlg.insertBefore(caja, antes);
    var inp = caja.querySelector('#hd-nombre');
    inp.value = nombre === NOMBRE_BASE ? '' : nombre;
    inp.placeholder = NOMBRE_BASE;
    inp.addEventListener('change', function () { guarda('hd_marca', inp.value.trim() || null); location.reload(); });
    var cont = caja.querySelector('#hd-paletas');
    Object.keys(PALETAS).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', k === paleta ? 'true' : 'false');
      b.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:5px;padding:8px 4px;border-radius:10px;cursor:pointer;font:inherit;font-size:.72rem;color:var(--text);background:transparent;border:2px solid ' + (k === paleta ? 'var(--x5-text)' : 'var(--line)');
      var P = PALETAS[k], muestra = P.fondo
        ? 'background:linear-gradient(135deg,' + P.fondo + ' 50%,' + (P.detalle || P.color) + ' 50%);box-shadow:inset 0 0 0 1px rgba(128,128,128,.45)'
        : 'background:' + P.color;
      b.innerHTML = '<span style="width:26px;height:26px;border-radius:50%;' + muestra + '"></span>' + P.nombre;
      b.addEventListener('click', function () { guarda('hd_paleta', k); location.reload(); });
      cont.appendChild(b);
    });
  }

  window.HubMarca = { nombre: function () { return nombre; }, paleta: function () { return paleta; }, PALETAS: PALETAS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();
