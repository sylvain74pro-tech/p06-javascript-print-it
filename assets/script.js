const slides = [
	{
		"image": "slide1.jpg",
		"tagLine": "Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image": "slide2.jpg",
		"tagLine": "Tirages photo haute définition <span>haute qualité et grand format</span>"
	},
	{
		"image": "slide3.jpg",
		"tagLine": "Grand choix de visuels <span>pour tous vos besoins</span>"
	},
	{
		"image": "slide4.png",
		"tagLine": "Autocollants <span>avec découpe sur mesure</span>"
	}
];

// 1. Sélection des éléments du DOM
const arrowLeft = document.querySelector('.arrow_left');
const arrowRight = document.querySelector('.arrow_right');
const dotsContainer = document.querySelector('.dots');
const bannerImg = document.querySelector('.banner-img');
const bannerText = document.querySelector('#banner p');

// Variable pour suivre la slide active
let currentIndex = 0;

// 2. Génération dynamique des bullet points
slides.forEach((slide, index) => {
	const dot = document.createElement('div');
	dot.classList.add('dot');
	if (index === 0) {
		dot.classList.add('dot_selected');
	}
	dotsContainer.appendChild(dot);
});

// Récupération de tous les points générés
const allDots = document.querySelectorAll('.dots .dot');

// 3. Fonction pour mettre à jour la slide, le texte et le point actif
function updateCarousel() {
	// Mise à jour de la source de l'image
	bannerImg.src = `./assets/images/slideshow/${slides[currentIndex].image}`;

	// Mise à jour du texte HTML
	bannerText.innerHTML = slides[currentIndex].tagLine;

	// Mise à jour des points
	allDots.forEach((dot, index) => {
		if (index === currentIndex) {
			dot.classList.add('dot_selected');
		} else {
			dot.classList.remove('dot_selected');
		}
	});
}

// 4. Événements sur les flèches
arrowRight.addEventListener('click', () => {
	currentIndex++;
	if (currentIndex >= slides.length) {
		currentIndex = 0; // Retour à la première slide (défilement infini)
	}
	updateCarousel();
});

arrowLeft.addEventListener('click', () => {
	currentIndex--;
	if (currentIndex < 0) {
		currentIndex = slides.length - 1; // Passage à la dernière slide
	}
	updateCarousel();
});