document.addEventListener('DOMContentLoaded', function () {

	// GIF
	var gifElement = document.getElementById('gifImage');
	var svgElement = document.getElementById('replacementSVG');

	if (gifElement) {

//		var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) && !navigator.userAgent.includes('CriOS');
		var gifDuration = 6200;

		gifElement.addEventListener('click', function () {
			window.location.href = 'https://chocolaterieperrier.ch/home';
		});

		svgElement.addEventListener('click', function () {
			window.location.href = 'https://chocolaterieperrier.ch/home';
		});

		gifElement.addEventListener('load', function () {
			setTimeout(function () {
				gifElement.style.display = 'none';
				svgElement.style.display = 'block';
			}, gifDuration);
		});

		gifElement.src = gifElement.src;

	} else {
		console.log('GIF element is not found');
	}

});
