// valentinlako.com: small progressive enhancements. The site works without this file.
(function () {
	// Footer year
	document.querySelectorAll('.year').forEach(function (el) {
		el.textContent = new Date().getFullYear();
	});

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
