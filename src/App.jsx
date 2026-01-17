import { Route, Routes } from 'react-router-dom';
import { EditQuiz, Home, Quiz } from './components';

export function App() {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/quiz" element={<Quiz />} />
			<Route path="/edit" element={<EditQuiz />} />
		</Routes>
	);
}
