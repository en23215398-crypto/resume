function toggleSection(header) {
  const content = header.nextElementSibling;
  if (content.classList.contains('hide')) {
    content.classList.remove('hide');
  } else {
    content.classList.add('hide');
  }
}
