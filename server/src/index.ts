import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import { StartEpisodeRequestSchema, ChooseOptionRequestSchema } from './schemas';
import { generateEpisodeStart, generateNextTurn } from './llm';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('Peacekeeper API is running');
});

app.post('/api/episode/start', async (req, res) => {
  try {
    const validatedData = StartEpisodeRequestSchema.parse(req.body);
    const response = await generateEpisodeStart(validatedData);
    res.json(response);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Invalid request', details: error });
  }
});

app.post('/api/episode/choose', async (req, res) => {
  try {
    const validatedData = ChooseOptionRequestSchema.parse(req.body);
    const response = await generateNextTurn(validatedData);
    res.json(response);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Invalid request', details: error });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
