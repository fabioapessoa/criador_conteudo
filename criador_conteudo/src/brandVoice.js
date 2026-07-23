/**
 * Regras de tom de voz e copywriting da AeroSimulados.
 * Centralizadas aqui para que qualquer prompt de geracao de conteudo
 * use exatamente as mesmas diretrizes.
 */

export const BRAND_VOICE = {
  marca: 'AeroSimulados',
  descricaoMarca:
    'Plataforma brasileira de preparacao para exames de aviacao (ANAC), com apostilas e creditos de simulacao. Mais de 9 anos de mercado e 25 mil alunos.',

  regras: [
    'Nunca usar travessao (em-dash) no texto.',
    'Nunca usar emojis.',
    'Nunca usar palavras-gatilho promocionais gastas (ex: "imperdivel", "corre", "unico", "ultima chance" usado em excesso).',
    'Tom conversacional, de pessoa para pessoa (1:1), como se estivesse escrevendo para um unico aluno.',
    'Assinar como "Fabio" quando fizer sentido no formato (email, WhatsApp).',
    'Frases curtas e diretas. Paragrafos curtos.',
  ],

  tecnicasPNL: [
    'Projecao futura: ajudar o leitor a se imaginar apos alcancar o resultado (ex: "imagina sair da prova sabendo que acertou").',
    'Espelhamento de identidade: falar com o leitor como alguem que ja e (ou esta a um passo de ser) o profissional que quer se tornar.',
    'Linguagem de consequencia: mostrar com clareza o que acontece se a pessoa agir ou nao agir, sem apelar para medo exagerado.',
  ],

  publico:
    'Estudantes e candidatos a exames da ANAC (comissarios, pilotos, despachantes), em sua maioria adultos se preparando para uma mudanca de carreira ou avanco profissional.',
};

/**
 * Monta o bloco de instrucoes de marca para ser injetado no system prompt.
 */
export function buildBrandVoiceInstructions() {
  return [
    `Marca: ${BRAND_VOICE.marca}`,
    BRAND_VOICE.descricaoMarca,
    '',
    'Publico-alvo:',
    BRAND_VOICE.publico,
    '',
    'Regras obrigatorias de escrita:',
    ...BRAND_VOICE.regras.map((r) => `- ${r}`),
    '',
    'Tecnicas de PNL para usar com naturalidade (sem exagerar, no maximo 1 ou 2 por texto):',
    ...BRAND_VOICE.tecnicasPNL.map((t) => `- ${t}`),
  ].join('\n');
}
