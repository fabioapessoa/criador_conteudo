import Anthropic from '@anthropic-ai/sdk';
import { buildSystemPrompt, buildUserPrompt, FORMATOS_DISPONIVEIS } from './prompts.js';

let client;

function getClient() {
  if (!client) {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error(
        'ANTHROPIC_API_KEY nao configurada. Copie .env.example para .env e preencha sua chave.'
      );
    }
    client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return client;
}

/**
 * Gera uma legenda de Instagram seguindo as regras de marca da AeroSimulados.
 *
 * @param {Object} params
 * @param {string} params.topic - Obrigatorio. Assunto/produto do post.
 * @param {'feed'|'reels'|'stories'|'carrossel'} [params.formato]
 * @param {string} [params.campanha]
 * @param {string} [params.cta]
 * @param {string} [params.observacoes]
 * @param {number} [params.quantidade] - Quantas variacoes gerar (padrao 1).
 * @returns {Promise<string[]>} Lista de legendas geradas.
 */
export async function generateCaption(params) {
  if (!params || !params.topic) {
    throw new Error('O campo "topic" e obrigatorio.');
  }

  if (params.formato && !FORMATOS_DISPONIVEIS.includes(params.formato)) {
    throw new Error(
      `Formato invalido: "${params.formato}". Use um de: ${FORMATOS_DISPONIVEIS.join(', ')}`
    );
  }

  const quantidade = params.quantidade && params.quantidade > 0 ? params.quantidade : 1;
  const anthropic = getClient();

  const system = buildSystemPrompt();
  const user = buildUserPrompt(params);

  const resultados = [];
  for (let i = 0; i < quantidade; i += 1) {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 600,
      system,
      messages: [{ role: 'user', content: user }],
    });

    const texto = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n')
      .trim();

    resultados.push(texto);
  }

  return resultados;
}
