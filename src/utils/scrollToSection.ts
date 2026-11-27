export function scrollToSection(id: string): void {
  const cleanId = id.replace(/^#/, '');

  if (!cleanId) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const element = document.getElementById(cleanId);
  if (!element) return;

  const stickyHeader = document.getElementById('site-sticky-header');
  const headerOffset = stickyHeader
    ? Math.round(stickyHeader.getBoundingClientRect().height)
    : 80;

  const y = Math.max(
    0,
    element.getBoundingClientRect().top + window.scrollY - headerOffset
  );

  window.scrollTo({
    top: y,
    behavior: 'smooth',
  });
}
