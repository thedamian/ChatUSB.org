// ChatUSB site: small, dependency-free enhancements. Nothing here talks to a network.
// Loaded in <head>: flag JS support right away (so reveal styles apply before first paint),
// then wire everything up once the document is parsed.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Top bar gets a solid backdrop once the page scrolls.
  var topbar = document.getElementById('topbar');
  function onScroll() { topbar.classList.toggle('scrolled', window.scrollY > 12); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal sections as they enter the viewport.
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // Hero demo: a simulated conversation that types itself out.
  var chat = document.getElementById('chat');
  if (!chat || reduceMotion) return;

  var convos = [
    {
      q: 'I got my blood test results back. Help me write questions for my doctor.',
      a: 'Happy to. Start with three: What do the out-of-range values mean for me? Should any test be repeated? What should change before my next visit?'
    },
    {
      q: "I'm behind on two credit cards. Help me build a budget I can actually keep.",
      a: "Let's sort it out. First, list your fixed costs: rent, utilities, minimum payments. Then we'll choose which card to clear first and what you can free up each month."
    },
    {
      q: 'I need to write a difficult letter to my landlord. Firm, but polite.',
      a: 'Here is an opening: "I am writing about the repair I reported three weeks ago, which is still unresolved." Tell me the details and I will draft the rest.'
    }
  ];

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function addMsg(kind) {
    var p = document.createElement('p');
    p.className = 'msg ' + kind;
    chat.appendChild(p);
    return p;
  }

  async function typeChars(el, text, delay) {
    el.classList.add('typing');
    for (var i = 1; i <= text.length; i++) {
      el.textContent = text.slice(0, i);
      await wait(delay + Math.random() * delay);
    }
    el.classList.remove('typing');
  }

  async function streamWords(el, text) {
    var words = text.split(' ');
    for (var i = 1; i <= words.length; i++) {
      el.textContent = words.slice(0, i).join(' ');
      await wait(55 + Math.random() * 60);
    }
  }

  async function run() {
    await wait(2600); // let the static first exchange be read before animating
    for (var n = 1; ; n++) {
      var c = convos[n % convos.length];
      chat.classList.add('fading');
      await wait(350);
      chat.textContent = '';
      chat.classList.remove('fading');

      await typeChars(addMsg('user'), c.q, 16);
      await wait(450);
      var ai = addMsg('ai');
      ai.classList.add('thinking');
      await wait(1000);
      ai.classList.remove('thinking');
      await streamWords(ai, c.a);
      await wait(4200);
    }
  }

  run();
});
