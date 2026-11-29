// kartka A4 skalowana do szerokości kolumny
export function setupFit() {
  const frame = document.getElementById('page-frame');
  const sizer = document.getElementById('page-sizer');
  const page = document.getElementById('document-preview');
  if (!frame || !sizer || !page) return;

  const fit = () => {
    const scale = frame.clientWidth / page.offsetWidth;
    page.style.transform = `scale(${scale})`;
    sizer.style.height = `${page.offsetHeight * scale}px`;
  };

  const refit = () => requestAnimationFrame(fit);
  new ResizeObserver(refit).observe(frame);
  new ResizeObserver(refit).observe(page);
  document.fonts.ready.then(fit);
  fit();
}