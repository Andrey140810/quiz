import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getHistory } from '../utils/localStorageUtils';
import { ProgressScale } from './ProgressScale';

export const Home = () => {
	const [history, setHistory] = useState(() => getHistory());

	const formatDate = (dateStr) => {
		return new Date(dateStr).toLocaleString('ru-RU');
	};

	return (
		<div
			className="container mx-auto text-center mt-4"
			style={{ maxWidth: '800px' }}
		>
			<h1>Тестирование знаний</h1>
			<div className="d-flex justify-content-center gap-3 mb-4">
				<Link to="/quiz" className="btn btn-primary">
					Запустить тест
				</Link>
				<Link to="/edit" className="btn btn-secondary">
					Редактировать тест
				</Link>
			</div>
			<h2>История прохождения</h2>
			{history.length === 0 ? (
				<div className="text-muted">
					Пока что нет истории прохождения
				</div>
			) : (
				<ul className="list-group">
					{history.map((item, index) => (
						<li key={index} className="list-group-item">
							<div className="d-flex align-items-center">
								<span style={{ marginRight: '140px' }}>
									{formatDate(item.date)}
								</span>
								<ProgressScale
									correctAnswers={item.correctAnswers}
									totalQuestions={item.totalQuestions}
								/>
								<span style={{ marginLeft: '140px' }}>
									Верно: {item.correctAnswers} из{' '}
									{item.totalQuestions}
								</span>
							</div>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};
