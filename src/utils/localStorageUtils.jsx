const HISTORY_KEY = 'quizHistory';

export const getHistory = () => {
	try {
		const data = localStorage.getItem(HISTORY_KEY);
		return data ? JSON.parse(data) : [];
	} catch (error) {
		console.error('Ошибка чтения истории', error);
		return [];
	}
};

export const saveHistory = (entry) => {
	try {
		const history = getHistory();
		history.push(entry);
		localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
	} catch (error) {
		console.error('Ошибка сохранения истории', error);
	}
};
