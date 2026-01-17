import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export const EditQuiz = () => {
	const [test, setTest] = useState({ questions: [] });
	const [saving, setSaving] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const loadTest = async () => {
			try {
				const data = await api.getTest();
				setTest(data);
			} catch (error) {
				alert('Ошибка загрузки теста: ' + error.message);
			}
		};
		loadTest();
	}, []);

	const updateQuestionText = (qIndex, newText) => {
		const newQuestions = [...test.questions];
		newQuestions[qIndex].text = newText;
		setTest({ ...test, questions: newQuestions });
	};

	const updateOptionText = (qIndex, oIndex, newText) => {
		const newQuestions = [...test.questions];
		newQuestions[qIndex].options[oIndex].text = newText;
		setTest({ ...test, questions: newQuestions });
	};

	const removeQuestion = (qIndex) => {
		if (test.questions.length <= 1) return;
		const newQuestions = [...test.questions];
		newQuestions.splice(qIndex, 1);
		setTest({ ...test, questions: newQuestions });
	};

	const toggleCorrect = (qIndex, oIndex) => {
		const newQuestions = [...test.questions];
		newQuestions[qIndex].options[oIndex].isCorrect =
			!newQuestions[qIndex].options[oIndex].isCorrect;
		setTest({ ...test, questions: newQuestions });
	};

	const removeOption = (qIndex, oIndex) => {
		if (test.questions[qIndex].options.length <= 1) return;
		const newQuestions = [...test.questions];
		newQuestions[qIndex].options.splice(oIndex, 1);
		setTest({ ...test, questions: newQuestions });
	};

	const addOption = (qIndex) => {
		const newQuestions = [...test.questions];
		newQuestions[qIndex].options.push({ text: '', isCorrect: false });
		setTest({ ...test, questions: newQuestions });
	};

	const handleSave = async () => {
		setSaving(true);
		try {
			await api.saveTest(test);
			alert('Тест успешно сохранен!');
			navigate('/');
		} catch (error) {
			alert('Ошибка сохранения: ' + error.message);
		} finally {
			setSaving(false);
		}
	};

	const addQuestion = () => {
		setTest({
			...test,
			questions: [
				...test.questions,
				{ text: '', options: [{ text: '', isCorrect: false }] },
			],
		});
	};

	return (
		<div
			className="container mx-auto text-center mt-4"
			style={{ maxWidth: '800px' }}
		>
			<h2>Редактирование теста</h2>
			{test.questions.map((question, qIndex) => (
				<div key={qIndex} className="card mb-4">
					<div className="card-header d-flex justify-content-between align-items-center">
						<input
							type="text"
							value={question.text}
							className="form-control"
							onChange={(e) =>
								updateQuestionText(qIndex, e.target.value)
							}
							placeholder="Введите вопрос"
						/>
						<button
							сlassName="btn btn-sm btn-outline-danger"
							onClick={() => removeQuestion}
							disabled={test.questions.length <= 1}
						>
							Удалить вопрос
						</button>
					</div>
					<div className="card-body">
						{question.options.map((option, oIndex) => (
							<div className="input-group mb-2" key={oIndex}>
								<input
									type="text"
									className="form-control"
									value={option.text}
									placeholder="Вариант ответа"
									onChange={(e) =>
										updateOptionText(
											qIndex,
											oIndex,
											e.target.value,
										)
									}
								/>
								<div className="input-group-text">
									<input
										type="checkbox"
										checked={option.isCorrect}
										onChange={() =>
											toggleCorrect(qIndex, oIndex)
										}
									/>{' '}
									Правильный
								</div>
								<button
									className="btn btn-outline-secondary"
									onClick={() => removeOption(qIndex, oIndex)}
									disabled={
										test.questions[qIndex].options.length <=
										1
									}
								>
									Удалить
								</button>
							</div>
						))}
						<button
							className="btn btn-sm btn-outline-success mt-2"
							onClick={() => addOption(qIndex)}
						>
							Добавить вариант
						</button>
					</div>
				</div>
			))}
			<div className="d-flex justify-content-center align-items-end gap-3 mt-4 mb-4">
				<div>
					<button className="btn btn-success" onClick={addQuestion}>
						Добавить вопрос
					</button>
				</div>
				<div className="d-flex justify-content-center gap-3 mt-4">
					<button
						className="btn btn-secondary"
						onClick={() => navigate(-1)}
					>
						Назад
					</button>
					<button
						className="btn btn-primary"
						onClick={handleSave}
						disabled={saving}
					>
						{saving ? 'Сохранение...' : 'Сохранить'}
					</button>
				</div>
			</div>
		</div>
	);
};
