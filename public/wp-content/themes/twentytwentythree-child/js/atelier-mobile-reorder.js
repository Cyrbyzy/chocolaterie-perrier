document.addEventListener("DOMContentLoaded", function() {
    if (window.innerWidth <= 800) {
        const atelierPresentation = document.querySelector('.atelier-presentation');
        if (!atelierPresentation) return;
        const imageContainer = atelierPresentation.querySelector('.presentation-container');
        if (!imageContainer) return;
        const image = imageContainer.querySelector('img');
        const paragraphP2 = atelierPresentation.querySelector('.p2'); // Ensure this is the correct selector

        // Insert the image before the paragraph p2
        // Ensure the paragraphP2 is the direct sibling after the imageContainer for this to work
        atelierPresentation.insertBefore(image, paragraphP2);
    }
});
