export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    // Убираем решетку из URL, если она там есть (на всякий случай)
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    // Плавно скроллим
    element.scrollIntoView({ behavior: 'smooth' });
  }
}