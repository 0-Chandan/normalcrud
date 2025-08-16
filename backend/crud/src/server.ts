import express from 'express';
import routes from './rotues'; // Make sure the file name is correct
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';

// Load environment variables
dotenv.config();

const app = express();

// Enable CORS
app.use(cors({ origin: '*' }));

// Enable request logging
app.use(morgan('dev'));

// Parse JSON request bodies
app.use(express.json());

// Routes
app.use(routes);

// Root endpoint
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

// Start server
const port = process.env.PORT || 3000;
const ip = '192.168.1.5'; // Your PC's local IP

app.listen(port, () => {
    console.log(`✅ Server started at: http://${ip}:${port}`);
});
