document.addEventListener('DOMContentLoaded', () => {
	console.log('DOMContentLoaded');

	function slide(direction) {
		if (
			document.querySelector('.left-slide') ||
			document.querySelector('.right-slide')
		) {
			return;
		}

		const container = document.querySelector('.carousels');
		const foods = document.querySelectorAll('.food');

		foods.forEach((child) => {
			child.classList.add(direction ? 'left-slide' : 'right-slide');
		});

		if (!direction) {
			const last = [...foods].pop();
			const first = [...foods].shift();
			container.insertBefore(last, first);
		}

		if (direction) {
			const first = [...foods].shift();
			container.appendChild(first);
		}

		window.setTimeout(() => {
			console.log('foreach');
			foods.forEach((child) => {
				child.classList.remove(
					direction ? 'left-slide' : 'right-slide'
				);
			});
		}, 500);
	}

	const prev = document.querySelector('.prev');
	const next = document.querySelector('.next');

	prev.addEventListener('click', () => {
		slide(true);
	});

	next.addEventListener('click', () => {
		slide(false);
	});
});
