"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const rotues_1 = __importDefault(require("./rotues")); // Make sure the file name is correct
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const morgan_1 = __importDefault(require("morgan"));
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
// Enable CORS
app.use((0, cors_1.default)({ origin: '*' }));
// Enable request logging
app.use((0, morgan_1.default)('dev'));
// Parse JSON request bodies
app.use(express_1.default.json());
// Routes
app.use(rotues_1.default);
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
