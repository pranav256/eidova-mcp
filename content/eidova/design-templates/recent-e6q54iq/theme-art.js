/* Original Eidova demo artwork. Required dependency notices are in THIRD_PARTY_NOTICES.txt. */
(() => {
  const bars = Array.from({ length: 19 }, (_, index) => `<i style="--i:${index};--h:${22 + Math.sin(index * 1.7) ** 2 * 62}%"></i>`).join('');
  const waves = Array.from({ length: 14 }, (_, index) => `<path d="M-30 ${48 + index * 6} C35 ${-12 + index * 6},65 ${108 + index * 6},130 ${48 + index * 6} S225 ${-12 + index * 6},290 ${48 + index * 6}" style="--i:${index}"/>`).join('');
  const art = {
    orb: '<span class="eidova-orbit"><i></i><i></i><i></i><b></b></span>',
    beam: '<span class="eidova-beam"><span>Working<i>•••</i></span></span>',
    metal: '<span class="eidova-metal"><i></i><b></b></span>',
    gooey: '<span class="eidova-gooey"><i></i><i></i><i></i></span>',
    image: '<span class="eidova-image"><svg viewBox="0 0 220 170" aria-hidden="true"><defs><linearGradient id="eidova-sky" x2="0" y2="1"><stop stop-color="#e7c5ff"/><stop offset="1" stop-color="#8d9ff4"/></linearGradient></defs><rect width="220" height="170" rx="8" fill="url(#eidova-sky)"/><circle cx="160" cy="42" r="23" fill="#fff1bd"/><path d="M-10 150L65 67L138 150Z" fill="#5665bb"/><path d="M60 170L155 82L230 170Z" fill="#27345f"/><path d="M-5 139Q64 114 114 149T225 137V180H-5Z" fill="#1c2748"/></svg><i></i><b></b></span>',
    voice: `<span class="eidova-voice">${bars}</span>`,
    'voice-ring': '<span class="eidova-ring"><i></i><b></b><small>Listening</small></span>',
    'distortion-waves': `<svg class="eidova-waves" viewBox="0 0 260 190" aria-hidden="true">${waves}</svg>`,
    avatars: '<span class="eidova-bots"><span><i></i><i></i><b></b></span><span><i></i><i></i><b></b></span><span><i></i><i></i><b></b></span></span>',
  };
  window.eidovaThemeArt = art;
  document.querySelectorAll('[data-eidova-art]').forEach(stage => {
    stage.innerHTML = art[stage.dataset.eidovaArt] || '';
  });
})();
