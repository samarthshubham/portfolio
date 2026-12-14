const caseDialogs = new Map();
let caseTrigger = null;

function clearCaseHash() {
  history.replaceState(null, '', location.pathname + location.search);
}

function replaceCloseLinkWithButton(dialog) {
  const closeLink = dialog.querySelector('.case-close');
  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = closeLink.className;
  closeButton.setAttribute('aria-label', closeLink.getAttribute('aria-label'));
  closeButton.innerHTML = closeLink.innerHTML;
  closeLink.replaceWith(closeButton);
  closeButton.addEventListener('click', () => dialog.close());
}

function openCase(hash, trigger) {
  const dialog = caseDialogs.get(hash);
  if (!dialog || dialog.open) return;
  caseTrigger = trigger || document.querySelector(`.proj a[href="${hash}"]`);
  document.documentElement.classList.add('case-open');
  dialog.showModal();
  dialog.querySelector('.dlg').scrollTop = 0;
  history.replaceState(null, '', hash);
}

document.querySelectorAll('.case-fallback').forEach((fallback) => {
  const dialog = document.createElement('dialog');
  dialog.className = 'case';
  dialog.setAttribute('aria-labelledby', fallback.getAttribute('aria-labelledby'));
  dialog.append(fallback.querySelector('.dlg'));
  replaceCloseLinkWithButton(dialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('case-open');
    clearCaseHash();
    caseTrigger?.focus();
    caseTrigger = null;
  });
  document.body.append(dialog);
  caseDialogs.set(`#${fallback.id}`, dialog);
});

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#case-"]');
  if (!link || !caseDialogs.has(link.hash)) return;
  event.preventDefault();
  openCase(link.hash, link);
});

window.addEventListener('hashchange', () => openCase(location.hash));
openCase(location.hash);
