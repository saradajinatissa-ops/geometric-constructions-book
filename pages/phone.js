/* ෆෝන් තිර සඳහා: පුවරුව තිරයේම රැඳේ, උපදෙස් කොටස පමණක් අනුචලනය වේ. "ලොකු කරන්න" බොත්තම. */
(function () {
  if (new URLSearchParams(location.search).get('lang') === 'en' && !window.translateEnglish) {
    var translator = document.createElement('script');
    translator.src = 'english.js';
    document.head.appendChild(translator);
  }
  var css = document.createElement('style');
  var L = 'html.lesson ';
  css.textContent =
  '@media (max-width:931px){' +
    'html body{padding:3px!important}' +
    /* පාඩම් පිටු */
    'html.lesson,html.lesson body{height:100%;overflow:hidden;box-sizing:border-box}' +
    L+'#scaler,'+L+'#box{width:100%!important;height:100%!important;transform:none!important}' +
    L+'#box{display:flex;flex-direction:column;border-radius:8px}' +
    L+'#top{flex:none;padding:2px 8px!important;gap:6px!important;height:auto!important;min-height:46px}' +
    L+'#top h1{font-size:16px!important}' + L+'#top p{font-size:11.5px!important;line-height:1.25}' +
    L+'#main{flex:1;min-height:0;height:auto!important;flex-direction:column}' +
    L+'#zoomWrap{flex:none;width:100%;max-height:52vh;overflow:hidden}' +
    L+'#paper{display:block;width:100%!important;height:auto!important;max-height:52vh}' +
    L+'#zoomWrap.big #paper{width:170%!important;max-width:none;max-height:none}' +
    L+'#tray{flex:1;min-height:0;width:100%!important;overflow-y:auto!important;padding:8px 10px!important;-webkit-overflow-scrolling:touch}' +
    L+'#tray h2{display:none}' +
    L+'#say{font-size:16px!important;line-height:1.65!important;height:auto!important;min-height:0!important;max-height:120px;overflow-y:auto;margin-bottom:8px}' +
    L+'.tool{font-size:15.5px!important;min-height:46px!important}' +
    '#zoomBar{flex:none;display:flex;gap:6px;justify-content:center;padding:6px;background:#eef1ee;border-block:1px solid #b8c3be}' +
    '#zoomBar button{min-height:38px;min-width:44px;padding:0 12px;border:0;border-radius:19px;background:#f3c935;color:#2a2205;font:600 15px system-ui,sans-serif;box-shadow:0 3px 0 #9a7508}' +
    '#zoomBar button[hidden]{display:none}' +
    /* පටුන */
    'html:not(.lesson) #scaler,html:not(.lesson) #box{width:100%!important;height:auto!important;transform:none!important}' +
    '#sheet{padding:10px!important}' +
    '#list{grid-template-columns:1fr!important;grid-template-rows:none!important;grid-auto-flow:row!important;height:auto!important}' +
    '.it{min-height:50px!important;font-size:16.5px!important}' +
  '}' +
  '@media (min-width:932px){#zoomBar{display:none}}';
  function start() {
    document.head.appendChild(css);
    var paper = document.getElementById('paper');
    if (!paper) return;
    document.documentElement.classList.add('lesson');
    var wrap = document.createElement('div'); wrap.id = 'zoomWrap';
    paper.parentNode.insertBefore(wrap, paper); wrap.appendChild(paper);
    var bar = document.createElement('div'); bar.id = 'zoomBar';
    wrap.parentNode.insertBefore(bar, wrap.nextSibling);
    function add(text, label, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = text;
      b.setAttribute('aria-label', label); b.addEventListener('click', fn); bar.appendChild(b); return b;
    }
    var arrows = [];
    var zoom = add('🔍 ලොකු කරන්න', 'ලොකු කරන්න', function () {
      var big = !wrap.classList.contains('big');
      if (big) wrap.style.height = wrap.offsetHeight + 'px'; else wrap.style.height = '';
      wrap.classList.toggle('big', big);
      zoom.textContent = big ? '↩ කුඩා' : '🔍 ලොකු කරන්න';
      arrows.forEach(function (a) { a.hidden = !big; });
      if (big) { wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2; wrap.scrollTop = (wrap.scrollHeight - wrap.clientHeight) / 2; }
      else { wrap.scrollLeft = wrap.scrollTop = 0; }
    });
    [['◀', 'වමට', -1, 0], ['▲', 'ඉහළට', 0, -1], ['▼', 'පහළට', 0, 1], ['▶', 'දකුණට', 1, 0]].forEach(function (d) {
      var a = add(d[0], d[1], function () { wrap.scrollLeft += d[2] * wrap.clientWidth * 0.3; wrap.scrollTop += d[3] * wrap.clientHeight * 0.3; });
      a.hidden = true; arrows.push(a);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
