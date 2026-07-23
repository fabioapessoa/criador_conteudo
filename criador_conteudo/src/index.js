import 'dotenv/config';
import { generateCaption } from './generateContent.js';
import { FORMATOS_DISPONIVEIS } from './prompts.js';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const item = argv[i];
    if (item.startsWith('--')) {
      const key = item.slice(2);
      const value = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true;
      args[key] = value;
      if (value !== true) i += 1;
    }
  }
  return args;
}

function printHelp() {
  console.log(`
Uso: npm run cli -- --topic "apostila de RPA" [opcoes]

Opcoes:
  --topic         Assunto do post (obrigatorio)
  --formato       ${FORMATOS_DISPONIVEIS.join(' | ')} (padrao: feed)
  --campanha      Nome da campanha, se houver
  --cta           Call to action desejado
  --observacoes   Instrucoes extras
  --quantidade    Numero de variacoes a gerar (padrao: 1)

Exemplo:
  npm run cli -- --topic "apostila de RPA" --formato reels --cta "link na bio" --quantidade 2
`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    return;
  }

  if (!args.topic) {
    printHelp();
    process.exitCode = 1;
    return;
  }

  const legendas = await generateCaption({
    topic: args.topic,
    formato: args.formato,
    campanha: args.campanha,
    cta: args.cta,
    observacoes: args.observacoes,
    quantidade: args.quantidade ? Number(args.quantidade) : undefined,
  });

  legendas.forEach((legenda, i) => {
    if (legendas.length > 1) console.log(`\n--- Variacao ${i + 1} ---`);
    console.log(legenda);
  });
}

main().catch((err) => {
  console.error('Erro:', err.message);
  process.exitCode = 1;
});
