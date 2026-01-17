import { Router } from 'express';
import { Quiz } from '../models/QuizModel.js';
import chalk from 'chalk';

const router = Router();

router.get('/test', async (req, res) => {
	try {
		let quiz = await Quiz.findOne();
		if (!quiz) {
			quiz = new Quiz({
				questions: [
					{
						text: 'Какой язык программирования используется в React?',
						options: [
							{
								text: 'Java',
								isCorrect: false,
							},
							{
								text: 'JavaScript',
								isCorrect: true,
							},
							{
								text: 'Python',
								isCorrect: false,
							},
						],
					},
				],
			});
			await quiz.save();
		}
		res.json(quiz);
	} catch (error) {
		console.log(chalk.red('Ошибка сервера', error));
		res.status(500).json({ error: 'Ошибка сервера' });
	}
});

router.put('/test', async (req, res) => {
	try {
		const { questions } = req.body;
		if (!questions || !Array.isArray(questions)) {
			return res.status(400).json({ error: 'Неверный формат данных' });
		}
		if (questions.length === 0) {
			return res
				.status(400)
				.json({ error: 'Тест должен содеражать хотя бы 1 вопрос' });
		}
		for (const q of questions) {
			if (
				!q.text ||
				!Array.isArray(q.options) ||
				q.options.length === 0
			) {
				return res.status(400).json({ error: 'Некорректный вопрос' });
			}
			for (const opt of q.options) {
				if (!opt.text) {
					return res
						.status(400)
						.json({ error: 'Вариант ответа не может быть пустым' });
				}
			}
		}

		let quiz = await Quiz.findOne();
		if (!quiz) {
			quiz = new Quiz({ questions });
		} else {
			quiz.questions = questions;
		}
		await quiz.save();
		res.json(quiz);
	} catch (error) {
		console.log(chalk.red('Ошибка сохранения', error));
		res.status(500).json({ error: 'Ошибка сохранения' });
	}
});

export default router;
