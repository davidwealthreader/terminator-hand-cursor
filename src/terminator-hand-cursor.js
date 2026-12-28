/*!
 * terminator-hand-cursor
 * A metal hand that points at clickable elements as the pointer approaches them.
 * (c) 2026 David Lozano Lucas. MIT License.
 */
(function (global) {
  'use strict';

  var DEFAULTS = {
    src: 'terminator-hand.webp',
    selector: 'a[href], button:not([disabled]), [role="button"], summary, label[for], select, input:not([type="hidden"]):not([disabled]), textarea',
    reach: 180,
    closing: 140,
    opacity: 0.66,
    width: 'min(21rem, 60vw, 44vh)',
    zIndex: -1,
    tilt: 22
  };

  // Sprite sheet: 75 frames of 336 x 544 in 11 columns; the fingertip stays at (232, 112).
  var SPRITE = { columns: 11, last: 74, width: 336, height: 544, tipX: 69.0476, tipY: 20.5882 };

  function init(options) {
    var o = {};
    for (var k in DEFAULTS) o[k] = options && options[k] !== undefined ? options[k] : DEFAULTS[k];

    var enabled = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none) and (any-hover: hover)');
    var hand = document.createElement('div');
    var canvas = document.createElement('canvas');
    var brush = canvas.getContext('2d');
    var sheet = new Image();
    var wanted = 0, painted = -1;

    hand.className = 'terminator-hand-cursor';
    hand.setAttribute('aria-hidden', 'true');
    hand.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:' + o.zIndex;
    canvas.width = SPRITE.width;
    canvas.height = SPRITE.height;
    canvas.style.cssText = 'display:block;height:auto;width:' + o.width +
      ';transform-origin:' + SPRITE.tipX + '% ' + SPRITE.tipY + '%;translate:-' + SPRITE.tipX + '% -' + SPRITE.tipY +
      '%;opacity:0;scale:.93;transition:opacity 180ms,rotate 180ms ease-out,scale 170ms';
    hand.appendChild(canvas);
    document.body.appendChild(hand);

    function paint() {
      if (!brush || !sheet.naturalWidth || wanted === painted) return;
      brush.clearRect(0, 0, SPRITE.width, SPRITE.height);
      brush.drawImage(sheet, wanted % SPRITE.columns * SPRITE.width, Math.floor(wanted / SPRITE.columns) * SPRITE.height,
        SPRITE.width, SPRITE.height, 0, 0, SPRITE.width, SPRITE.height);
      painted = wanted;
    }

    function hide() {
      canvas.style.opacity = 0;
      canvas.style.scale = '.93';
    }

    function nearest(x, y) {
      var best = Infinity, elements = document.querySelectorAll(o.selector);
      for (var i = 0; i < elements.length; i++) {
        var rects = elements[i].getClientRects();
        for (var j = 0; j < rects.length; j++) {
          var r = rects[j];
          if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
          var d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
          if (d < best) best = d;
        }
      }
      return best;
    }

    function follow(event) {
      if (event.pointerType === 'touch') return hide();
      var x = event.clientX, y = event.clientY;
      var over = event.target.closest && event.target.closest(o.selector);
      var distance = over ? 0 : nearest(x, y);
      if (distance >= o.reach) return hide();
      if (!sheet.src) sheet.src = o.src;
      // Open palm while far away; the fingertip touches the element when the pointer is on it.
      wanted = Math.round(SPRITE.last * Math.max(0, 1 - distance / o.closing));
      paint();
      canvas.style.opacity = o.opacity * Math.sqrt(1 - distance / o.reach);
      canvas.style.scale = over && event.buttons & 1 ? '1' : '.93';
      canvas.style.rotate = o.tilt * (x / innerWidth - 0.5) + 'deg';
      hand.style.translate = x + 'px ' + y + 'px';
    }

    function listen(on) {
      var m = on ? 'addEventListener' : 'removeEventListener';
      ['pointermove', 'pointerdown', 'pointerup'].forEach(function (t) { document[m](t, follow); });
      document.documentElement[m]('pointerleave', hide);
      document[m]('keydown', hide);
      global[m]('scroll', hide, { passive: true });
      global[m]('blur', hide);
    }

    function configure() {
      hide();
      hand.hidden = !enabled.matches;
      listen(enabled.matches);
    }

    sheet.onload = paint;
    sheet.fetchPriority = 'low';
    enabled.addEventListener('change', configure);
    configure();

    return {
      element: hand,
      destroy: function () {
        listen(false);
        enabled.removeEventListener('change', configure);
        hand.remove();
      }
    };
  }

  var api = { init: init };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else global.TerminatorHandCursor = api;

  // Auto-start: <script src="terminator-hand-cursor.js" data-src="terminator-hand.webp"></script>
  var script = document.currentScript;
  if (script && script.hasAttribute('data-src')) {
    var start = function () { init({ src: script.getAttribute('data-src') }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  }
})(typeof window !== 'undefined' ? window : this);
