(() => {
  const account = document.currentScript.dataset.account;
  if (!account || location.hostname !== 'dkhader1503.github.io') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;

  const source = new URLSearchParams(location.search).get('utm_source');
  const tagged = ['nfc', 'linkedin', 'application'].includes(source);
  const referrer = tagged ? source : document.referrer ? new URL(document.referrer).hostname : '';
  const pending = [];
  window.goatcounter = { no_onload: true };
  function record(path, title, event = true) {
    const hit = { path, title, event, referrer };
    if (window.goatcounter.count) window.goatcounter.count(hit);
    else pending.push(hit);
  }

  record('/NFC-Card/', 'Engineering portfolio', false);
  const dialog = document.querySelector('#project-dialog');
  let lastProject;
  function trackProject() {
    const title = dialog.open && dialog.querySelector('#project-title')?.textContent;
    if (!title) {
      lastProject = null;
      return;
    }
    const project = window.PORTFOLIO_PROJECTS.find(item => item.title === title);
    if (project && project.id !== lastProject) {
      lastProject = project.id;
      record('project-' + project.id, 'Project · ' + title);
    }
  }
  new MutationObserver(trackProject).observe(dialog, {
    attributes: true, attributeFilter: ['open'], childList: true, subtree: true
  });
  trackProject();

  function trackDocument(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest('a[href]');
    if (!link || link.origin !== location.origin) return;
    if (link.pathname === '/NFC-Card/assets/Dylan-Khader-CV.pdf') record('cv-open', 'CV link');
    if (link.pathname === '/NFC-Card/assets/Dylan-Khader-Portfolio.pdf') record('portfolio-open', 'Portfolio link');
  }
  document.addEventListener('click', trackDocument, true);
  document.addEventListener('auxclick', trackDocument, true);

  const script = document.createElement('script');
  script.dataset.goatcounter = 'https://' + account + '.goatcounter.com/count';
  script.src = 'https://gc.zgo.at/count.js';
  script.onload = () => pending.splice(0).forEach(hit => window.goatcounter.count(hit));
  document.head.append(script);
})();
