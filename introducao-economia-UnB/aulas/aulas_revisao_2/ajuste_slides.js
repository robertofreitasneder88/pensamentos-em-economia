/* Ajuste de altura, sem alterar conteúdo e sem esconder texto. */
(function () {
  'use strict';
  function montar() {
    document.querySelectorAll('.reveal .slides > section').forEach(function (slide) {
      if (slide.querySelector(':scope > .slide-content-fit')) return;
      var envoltorio = document.createElement('div');
      envoltorio.className = 'slide-content-fit';
      var filhos = Array.from(slide.children).filter(function (el) {
        return !el.matches('.slide-nav, .rodape');
      });
      if (!filhos.length) return;
      slide.insertBefore(envoltorio, filhos[0]);
      filhos.forEach(function (el) { envoltorio.appendChild(el); });
    });
  }
  function ajustar(slide) {
    if (!slide || !slide.classList.contains('present')) return;
    var corpo = slide.querySelector(':scope > .slide-content-fit');
    if (!corpo) return;
    corpo.style.transform = 'none';
    corpo.style.width = '100%';
    var nav = slide.querySelector(':scope > .slide-nav');
    var limiteInferior = nav ? nav.offsetTop - 16 : slide.clientHeight - 75;
    var disponivel = Math.max(150, limiteInferior - corpo.offsetTop);
    var altura = corpo.scrollHeight;
    if (!altura || altura <= disponivel) return;
    var fator = Math.min(1, disponivel / altura);
    for (var i = 0; i < 8; i++) {
      corpo.style.width = (100 / fator).toFixed(4) + '%';
      altura = corpo.scrollHeight;
      var novo = Math.min(1, disponivel / Math.max(altura, 1));
      if (Math.abs(novo - fator) < .002) { fator = Math.min(novo, fator); break; }
      fator = Math.min(fator, novo);
    }
    corpo.style.width = (100 / fator).toFixed(4) + '%';
    corpo.style.transform = 'scale(' + (fator * .985).toFixed(5) + ')';
  }
  function executar() {
    montar();
    document.querySelectorAll('.reveal .slides > section.present').forEach(ajustar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', executar);
  else executar();
  window.addEventListener('load', executar);
  window.addEventListener('resize', executar);
  if (window.Reveal && typeof Reveal.on === 'function') {
    Reveal.on('ready', executar);
    Reveal.on('slidechanged', function (e) { ajustar(e.currentSlide); });
  } else {
    document.addEventListener('readystatechange', function () {
      if (window.Reveal && typeof Reveal.on === 'function') {
        Reveal.on('ready', executar);
        Reveal.on('slidechanged', function (e) { ajustar(e.currentSlide); });
      }
    });
  }
})();
