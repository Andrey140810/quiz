export const ProgressScale = ({ correctAnswers, totalQuestions }) => {
	if (totalQuestions === 0) return <div>—</div>;

	const segments = totalQuestions;

	return (
		<div className="d-flex align-items-center gap-2">
			<span>0</span>
			<div
				style={{
					flexGrow: 1,
					height: '16px',
					width: '150px',
					borderRadius: '6px',
					backgroundColor: '#eee',
					position: 'relative',
					display: 'flex',
					overflow: 'hidden',
					border: '1px solid #ddd',
				}}
			>
				{Array.from({ length: segments }).map((_, index) => {
					const isCorrect = index < correctAnswers;
					return (
						<div
							key={index}
							style={{
								width: `${100 / segments}%`,
								height: '100%',
								backgroundColor: isCorrect
									? '#4caf50'
									: '#f44336',
								borderRight:
									index === segments - 1
										? 'none'
										: '1px solid white',
								boxSizing: 'border-box',
							}}
						/>
					);
				})}
			</div>
			<span>{totalQuestions}</span>
		</div>
	);
};
