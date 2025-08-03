import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	return {
		//todos: await fetch('http://3.133.151.30:8000').then((data) => data.json())
		todos: await fetch('http://127.0.0.1:8000').then((data) => data.json())
	};
};
