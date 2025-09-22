document.addEventListener('DOMContentLoaded', () => {
	const form = document.querySelector('.register');
	form.addEventListener('submit', (e) => {
		e.preventDefault();

		const data = new FormData(form);
		const name = data.get('name');
		const email = data.get('email');
		const gender = data.get('gender');
		const dob = data.get('dob');
		const password = data.get('password');

		if (!name || !email || !gender || !dob || !password) {
			alert('Please fill all fields');
			return;
		}

		if (name.length < 5) {
			alert('Name must be at least 5 characters');
			return;
		}

		if (!email.includes('@') || !email.includes('.')) {
			alert('Invalid email format');
			return;
		}

		if (gender !== 'male' && gender !== 'female' && gender !== 'other') {
			alert('Invalid gender');
			return;
		}

		const date = new Date(dob);
		if (isNaN(date.getTime())) {
			alert('Invalid date of birth');
			return;
		}

		if (date.getTime() > Date.now()) {
			alert('Date of birth must be in the past');
			return;
		}

		if (password.length < 8) {
			alert('Password must be at least 8 characters');
			return;
		}

		alert('Registration successful');
		form.reset();
	});
});
