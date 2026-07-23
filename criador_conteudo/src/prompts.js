import { buildBrandVoiceInstructions } from './brandVoice.js';

const FORMATOS = {
  feed: 'Post de feed do Instagram: legenda completa, pode ter varios paragrafos curtos.',
  reels: 'Legenda de Reels: mais curta e direta, pensada para complementar um video.',
  stories: 'Texto para Stories: bem curto, 1 a 2 frases, para aparecer sobre uma imagem ou video.',
  carrossel: 'Legenda de carrossel: introduz o assunto e convida a pessoa a arrastar para o lado para ver os slides.',
};

/**
 * Monta o system prompt com as regras de marca.
 */
export function buildSystemPrompt() {
  return [
    'Voce e um redator publicitario especializado em copywriting para redes sociais.',
    'Seu trabalho e escrever legendas de Instagram para a AeroSimulados seguindo rigorosamente as regras abaixo.',
    '',
    buildBrandVoiceInstructions(),
    '',
    'Responda APENAS com a legenda final, sem explicacoes, sem markdown, sem aspas ao redor do texto.',
  ].join('\n');
}

/**
 * Monta o prompt do usuario com os detalhes do post especifico.
 *
 * @param {Object} params
 * @param {string} params.topic - Assunto ou produto do post (ex: "apostila de RPA").
 * @param {string} [params.formato] - feed | reels | stories | carrossel
 * @param {string} [params.campanha] - Nome da campanha, se houver (ex: "aniversario", "Copa do Mundo").
 * @param {string} [params.cta] - Call to action desejado (ex: "link na bio").
 * @param {string} [params.observacoes] - Qualquer instrucao extra pontual.
 */
export function buildUserPrompt({ topic, formato = 'feed', campanha, cta, observacoes }) {
  const formatoDescricao = FORMATOS[formato] || FORMATOS.feed;

  const linhas = [
    `Formato: ${formatoDescricao}`,
    `Assunto do post: ${topic}`,
  ];

  if (campanha) linhas.push(`Campanha: ${campanha}`);
  if (cta) linhas.push(`Call to action a incluir: ${cta}`);
  if (observacoes) linhas.push(`Observacoes adicionais: ${observacoes}`);

  linhas.push('', 'Escreva a legenda agora.');

  return linhas.join('\n');
}

export const FORMATOS_DISPONIVEIS = Object.keys(FORMATOS);
