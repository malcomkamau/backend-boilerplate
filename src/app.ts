import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import { responseFormatter } from './utils/formatter';
import { errorHandler } from './middlewares/errorHandler';
import v1Routes from './api/v1';

const app: Application = express();

// Security Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window`
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Response Formatter
app.use(responseFormatter);

// API Versioning
app.use('/api/v1', v1Routes);

// Error Handling
app.use(errorHandler);

export default app;
