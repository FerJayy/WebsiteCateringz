const promos = [
	{
		name: 'Intimate Wedding Package',
		description:
			'Perfect for small, elegant weddings with personalized culinary delights.',
		image: 'images/promos/wedding.jpg',
		sale: true,
		new: false,
		price: '$1,200',
		rating: '4.5',
		list: [
			'Customizable three-course meal',
			'Locally sourced ingredients',
			'Dedicated chef and serving staff',
		],
	},
	{
		name: 'Corporate Event Package',
		description:
			'Ideal for company events, offering professional and impressive dining experiences.',
		image: 'images/promos/corporate.jpg',
		sale: true,
		new: false,
		price: '$1,500',
		rating: '4.5',
		list: [
			'Buffet or plated options',
			'Variety of dishes',
			'Full service setup and cleanup',
		],
	},
	{
		name: 'Personal Celebration Package',
		description:
			'Great for birthdays, anniversaries, and personal milestones with delightful, tailored menus.',
		image: 'images/promos/personal.jpg',
		sale: true,
		new: false,
		price: '$800',
		rating: '4.5',
		list: [
			'Appetizers, main course, and desserts',
			'Customizable menu preferences',
			'Elegant table setup and decorations',
		],
	},
	{
		name: 'Cocktail Party Package',
		description:
			'Perfect for social gatherings, offering a variety of appetizers and drinks.',
		image: 'images/promos/cocktail.jpg',
		sale: false,
		new: true,
		price: '$900',
		rating: '4.5',
		list: [
			'Selection of gourmet appetizers',
			'Signature cocktails and beverages',
			'Professional bartending service',
		],
	},
	{
		name: 'Family Gathering Package',
		description:
			'Ideal for reunions and family gatherings with a homey, comforting menu.',
		image: 'images/promos/family.jpg',
		sale: false,
		new: true,
		price: '$700',
		rating: '4.5',
		list: [
			'Family-style meal service',
			'Traditional and contemporary dishes',
			'Kid-friendly options available',
		],
	},
	{
		name: 'Holiday Feast Package',
		description:
			'Celebrate the holidays with a festive, gourmet meal for your friends and family.',
		image: 'images/promos/holiday.jpg',
		sale: false,
		new: true,
		price: '$1,100',
		rating: '4.5',
		list: [
			'Festive menu with seasonal dishes',
			'Dessert table with holiday treats',
			'Complete setup and festive decorations',
		],
	},
];

document.addEventListener('DOMContentLoaded', () => {
	const container = document.querySelector('#promos .three-columns');

	const params = new URLSearchParams(window.location.search);
	const search = params.get('search');

	render(
		container,
		promos.filter((promo) => {
			if (!search) return true;
			return promo.name.toLowerCase().includes(search.toLowerCase());
		})
	);

	const form = document.querySelector('.filter');
	if (search) form.querySelector('#search').value = search;

	form.addEventListener('submit', (e) => {
		e.preventDefault();

		const search = form.querySelector('#search');
		const type = form.querySelector('#type');

		render(
			container,
			promos
				.filter((promo) => {
					if (!search) return true;
					return promo.name
						.toLowerCase()
						.includes(search.value.toLowerCase());
				})
				.filter((promo) => {
					if (type.value === 'sale') return promo.sale;
					if (type.value === 'new') return promo.new;
					return true;
				})
		);
	});
});

function render(container, items) {
	if (!container) return;
	container.innerHTML = '';

	items.forEach((item) => {
		const promo = document.createElement('div');
		promo.classList.add('promo');

		promo.innerHTML = `
            <img src="${item.image}" alt="${item.name}" />
            <div class="detail">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <ul>
                    ${item.list.map((item) => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            <div class="bottom">
                <span>Price</span>
                <div class="price">
                    ${item.sale ? '<span class="sale">$2,000</span>' : ''}
                    ${item.new ? '<span class="new">New</span>' : ''}
                    <span>${item.price}</span>
                </div>
            </div>
        `;

		container.appendChild(promo);
	});
}
