// podgląd wysuwany z prawej (telefon i tablet): przyciski, tło, Esc i gesty
export function setupDrawer() {
  const pane = document.getElementById('preview-pane');
  if (!pane) return;

  const backdrop = document.getElementById('preview-backdrop');
  const dialog = document.getElementById('missing-dialog') as HTMLDialogElement | null;
  const desktop = window.matchMedia('(min-width: 1024px)');

  function setOpen(open: boolean) {
    pane!.dataset.open = String(open);
    if (backdrop) backdrop.dataset.open = String(open);
    document.body.classList.toggle('overflow-hidden', open);
  }

  document.getElementById('open-preview')?.addEventListener('click', () => setOpen(true));
  document.getElementById('close-preview')?.addEventListener('click', () => setOpen(false));
  backdrop?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
  desktop.addEventListener('change', () => setOpen(false));

  // gesty: przesunięcie w lewo otwiera, w prawo zamyka
  let startX = 0;
  let startY = 0;

  document.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (desktop.matches || dialog?.open) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 2) return;

    const open = pane.dataset.open === 'true';
    if (open && dx > 0) setOpen(false);
    if (!open && dx < 0) setOpen(true);
  }, { passive: true });
}