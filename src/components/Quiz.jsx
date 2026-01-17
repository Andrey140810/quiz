import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveHistory } from '../utils/localStorageUtils';
import { api } from '../services/api';

export const Quiz = () => {
	const [test, setTest] = useState(null);
	const [isFinished, setIsFinished] = useState(false);
	const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
	const [userAnswers, setUserAnswers] = useState([]);
	const [selectedOption, setSelectedOption] = useState(null);

	const navigate = useNavigate();

	useEffect(() => {
		const loadTest = async () => {
			try {
				const data = await api.getTest();
				setTest(data);
				setUserAnswers(new Array(data.questions.length).fill(null));
			} catch (error) {
				alert('Ошибка загрузки теста: ' + error.message);
			}
		};
		loadTest();
	}, []);

	useEffect(() => {
		if (test) {
			const currentAnswer = userAnswers[currentQuestionIndex];
			setSelectedOption(currentAnswer);
		}
	}, [currentQuestionIndex, test, userAnswers]);

	const handleOptionSelect = (optionIndex) => {
		const newAnswer = [...userAnswers];
		newAnswer[currentQuestionIndex] = optionIndex;
		setUserAnswers(newAnswer);
		setSelectedOption(optionIndex);
	};

	const handleNextQuestion = () => {
		if (currentQuestionIndex < test.questions.length - 1) {
			setCurrentQuestionIndex((prev) => prev + 1);
		} else {
			finishQuiz();
		}
	};

	const handlePrevQuestion = () => {
		if (currentQuestionIndex > 0) {
			setCurrentQuestionIndex((prev) => prev - 1);
		}
	};

	const finishQuiz = () => {
		let correctCount = 0;
		test.questions.forEach((q, i) => {
			const userAnswer = userAnswers[i];
			if (userAnswer !== null && q.options[userAnswer]?.isCorrect) {
				correctCount++;
			}
		});
		const result = {
			date: new Date().toISOString(),
			totalQuestions: test.questions.length,
			correctAnswers: correctCount,
		};

		saveHistory(result);
		setIsFinished(true);
	};

	if (!test) return <div className="container mt-4">Загрузка...</div>;
	if (isFinished) {
		return (
			<div
				className="container mt-4 text-center"
				style={{ maxWidth: '800px' }}
			>
				<h2>Правильных ответов:</h2>
				<h3 className="lead">
					{test.questions.reduce((acc, q, i) => {
						if (
							userAnswers[i] !== null &&
							q.options[userAnswers[i]]?.isCorrect
						) {
							return acc + 1;
						}
						return acc;
					}, 0)}
					/{test.questions.length}
				</h3>
				<div>
					<button
						onClick={() => navigate('/')}
						className="btn btn-outline-primary"
					>
						На главную
					</button>
					<button
						onClick={() => window.location.reload()}
						className="btn btn-outline-primary"
					>
						Пройти еще раз
					</button>
				</div>
			</div>
		);
	}

	const currentQuestion = test.questions[currentQuestionIndex];
	const hasNext = selectedOption !== null;
	const isLast = currentQuestionIndex === test.questions.length - 1;

	return (
		<div
			className="container mx-auto text-center mt-4"
			style={{ maxWidth: '800px' }}
		>
			<div className="card">
				<div className="card-header d-flex justify-content-between">
					<span>
						{currentQuestionIndex + 1}/{test.questions.length}
					</span>
				</div>
				<div className="card-body">
					<h5 className="card-title mb-4">{currentQuestion.text}</h5>
					<div className="list-group">
						{currentQuestion.options.map((option, index) => (
							<button
								key={index}
								className={`list-group-item list-group-item-action ${
									selectedOption === index ? 'active' : ''
								}`}
								onClick={() => handleOptionSelect(index)}
							>
								{option.text}
							</button>
						))}
					</div>
				</div>
			</div>
			<div className="d-flex justify-content-between mt-4">
				<button
					className="btn btn-outline-secondary"
					onClick={handlePrevQuestion}
					disabled={currentQuestionIndex === 0}
				>
					Предыдущий вопрос
				</button>
				<button
					className={
						isLast ? 'btn btn-primary' : 'btn btn-outline-secondary'
					}
					disabled={!hasNext}
					onClick={handleNextQuestion}
				>
					{isLast ? 'Завершить' : 'Следующий вопрос'}
				</button>
			</div>
		</div>
	);
};
