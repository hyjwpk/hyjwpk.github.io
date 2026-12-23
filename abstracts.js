document.querySelectorAll('.pub-abstract-button').forEach((button) => {
  const abstract = document.getElementById(button.getAttribute('aria-controls'));

  button.addEventListener('click', () => {
    const expanded = abstract.hidden;
    abstract.hidden = !expanded;
    button.setAttribute('aria-expanded', String(expanded));
  });
});
