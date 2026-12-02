// valentinlako.com: small progressive enhancements. The site works without this file.
(function () {
	// Footer year
	document.querySelectorAll('.year').forEach(function (el) {
		el.textContent = new Date().getFullYear();
	});

	// Resume page: show the Print button only when JavaScript can run it.
	document.querySelectorAll('[data-print]').forEach(function (button) {
		button.hidden = false;
		button.addEventListener('click', function () { window.print(); });
	});

	// Resume page: highlight the section currently in view in the side menu.
	var navLinks = document.querySelectorAll('.resume-nav a[href^="#"]');
	if (navLinks.length && 'IntersectionObserver' in window) {
		var byId = {};
		navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
		var observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				var id = entry.target.querySelector('.resume-title').id;
				navLinks.forEach(function (a) { a.classList.remove('is-active'); });
				if (byId[id]) byId[id].classList.add('is-active');
			});
		}, { rootMargin: '-20% 0px -70% 0px' });
		document.querySelectorAll('.resume-block').forEach(function (block) { observer.observe(block); });
	}

	// Client work: play the store recording while a pointer hovers or a keyboard user focuses the card.
	var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
	var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (!canHover || reduceMotion) return;

	document.querySelectorAll('.work-card video').forEach(function (video) {
		var link = video.closest('a');
		var play = function () {
			var p = video.play();
			if (p && p.catch) p.catch(function () {});
		};
		var stop = function () { video.pause(); };
		link.addEventListener('mouseenter', play);
		link.addEventListener('mouseleave', stop);
		link.addEventListener('focus', play);
		link.addEventListener('blur', stop);
	});
})();
