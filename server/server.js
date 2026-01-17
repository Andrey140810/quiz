/* eslint-disable no-undef */
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import chalk from 'chalk';
import cors from 'cors';
import router from './routes/testRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(
	cors({
		origin: '*',
	}),
);
app.use(express.json());
app.use('/api', router);

mongoose
	.connect(process.env.MONGODB_URL)
	.then(() => {
		app.listen(port, () => {
			console.log(
				chalk.green(`Server has been started on port ${port}...`),
			);
		});
	})
	.catch((err) => console.log(chalk.red('MongoDB connection error!', err)));
