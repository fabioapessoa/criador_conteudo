import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { generateCaption } from './generateContent.js';
import { FORMATOS_DISPONIVEIS } from './prompts.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', formatosDisponiveis: FORMATOS_DISPONIVEIS });
});

/**
 * POST /generate
 * Body esperado:
 * {
 *   "topic": "apostila de RPA",
 *   "formato": "feed",       // opcional
 *   "campanha": "aniversario", // opcional
 *   "cta": "link na bio",    // opcional
 *   "observacoes": "...",    // opcional
 *   "quantidade": 1          // opcional
 * }
 *
 * Pensado para ser chamado a partir de um workflow n8n (nodo HTTP Request)
 * dentro do processo de criacao de conteudo para o Instagram.
 */
app.post('/generate', async (req, res) => {
  try {
    const legendas = await generateCaption(req.body);
    res.json({ legendas });
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
