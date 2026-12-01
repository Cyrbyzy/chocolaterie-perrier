// Carousel (from the original theme; guarded so pages without a gallery are safe)
document.addEventListener('DOMContentLoaded', function () {
	if (!document.querySelector('.gallery-container')) return; // only carousel pages (histoire / aujourdhui)
	var slides = document.getElementsByClassName("gallery-image");
	if (!slides.length) return;

	var slideIndex = 1;
	showSlides(slideIndex);

	var prevButton = document.querySelector('.gallery-prev');
	var nextButton = document.querySelector('.gallery-next');

	if (prevButton) {
		prevButton.addEventListener('click', function () {
			move(-1);
		});
	}

	if (nextButton) {
		nextButton.addEventListener('click', function () {
			move(1);
		});
	}

	function move(n) {
		showSlides(slideIndex += n);
	}

	function showSlides(n) {
		var i;
		var slides = document.getElementsByClassName("gallery-image");
		if (n > slides.length) { slideIndex = 1 }
		if (n < 1) { slideIndex = slides.length }
		for (i = 0; i < slides.length; i++) {
			slides[i].style.display = "none";
		}
		slides[slideIndex - 1].style.display = "block";
	}
});
