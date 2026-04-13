import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import express from 'express'
import dotenv from 'dotenv'
import logger from './lib/logger.js'
import tipRoutes from './routes/tipRoutes.js'

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors({
	origin: process.env.CLIENT_URL || 'http://localhost:3000',
	credentials: true
}));

app.use(helmet({
	contentSecurityPolicy: {
		directives: {
			'default-src': ["'self'"],
			'img-src': ["'self'", "data:"],
			'connect-src': ["'self'"],
			'script-src': ["'self'", "'unsafe-inline'"]
		}
	}
}));

app.use(express.json());
app.use(express.urlencoded());

app.use(morgan(':method :url :status :res[content-length] - :response-time ms', {
	stream: {
		write: (message) => logger.info(message.trim())
	}
}));

app.use('/tips', tipRoutes);

app.listen(PORT, () => {
	logger.info(`Server listening on port: ${PORT}`);
});
