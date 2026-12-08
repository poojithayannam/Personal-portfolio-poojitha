const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('on'));
  chip.classList.add('on');
  const f = chip.dataset.f;
  cards.forEach(card => {
    card.hidden = !(f === 'all' || card.dataset.c.split(' ').includes(f));
  });
}));