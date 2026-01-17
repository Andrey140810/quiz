import mongoose from 'mongoose';

const QuizSchema = mongoose.Schema(
	{
		questions: [
			{
				text: { type: String, required: true },
				options: [
					{
						text: { type: String, required: true },
						isCorrect: { type: Boolean, default: false },
					},
				],
			},
		],
	},
	{ timestamps: true },
);

export const Quiz = mongoose.model('Quiz', QuizSchema);
