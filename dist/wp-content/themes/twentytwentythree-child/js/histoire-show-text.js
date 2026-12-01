function expandText(btnElement) {
	const container = btnElement.parentElement;
	const paragraphs = container.querySelectorAll('p');

	if (paragraphs.length > 1) {
		const isExpanded = getComputedStyle(paragraphs[1]).display !== 'none';
		if (isExpanded) { // If already expanded, collapse
			btnElement.textContent = '+';
			// Hide all paragraphs except the first one
			paragraphs.forEach((p, index) => {
				if (index !== 0) {
					p.style.display = 'none';
					p.classList.remove('expanded');
				}
			});
		} else { // Expand
			btnElement.textContent = '-';
			paragraphs.forEach(p => {
				p.style.display = 'block';  // Ensure all paragraphs are displayed
				p.classList.add('expanded');
			});
		}
	} else {
		// Handle case with just one paragraph
		const isExpanded = paragraphs[0].classList.contains('expanded');
		if (isExpanded) {
			paragraphs[0].classList.remove('expanded');
			btnElement.textContent = '+';
		} else {
			paragraphs[0].classList.add('expanded');
			btnElement.textContent = '-';
		}
	}
}
