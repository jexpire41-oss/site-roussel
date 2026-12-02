// Filtre des bouquets par occasion.
// Les cartes sont écrites directement dans bouquets.html : elles sont visibles sans JavaScript
// et lisibles par les moteurs de recherche. Ce script ne fait que les masquer ou les afficher.

const filtres = document.querySelector('#filtres');
const cartes = document.querySelectorAll('#liste-bouquets > li');

function afficher(occasion) {
  cartes.forEach((carte) => {
    const occasions = carte.dataset.occasions.split(' ');
    carte.hidden = occasion !== 'toutes' && !occasions.includes(occasion);
  });
}

filtres.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('button');
  if (!bouton) return;
  filtres.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === bouton));
  afficher(bouton.dataset.occasion);
});
