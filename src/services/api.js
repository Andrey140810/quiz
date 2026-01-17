const BASIC_URL = 'http://localhost:3001/api';

export const api = {
	getTest: async () => {
		const response = await fetch(`${BASIC_URL}/test`);
		if (!response.ok) throw new Error('Не удалось загрузить тест!');
		return await response.json();
	},
	saveTest: async (testData) => {
		const response = await fetch(`${BASIC_URL}/test`, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(testData),
		});
		if (!response.ok) throw new Error('Не удалось сохранить тест!');
		return await response.json();
	},
};
