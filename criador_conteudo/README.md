# criador_conteudo

Sistema para geracao automatica de posts e legendas para o Instagram da AeroSimulados, usando IA (Claude) e seguindo as regras de copywriting ja definidas para a marca (sem travessao, sem emojis, sem palavras-gatilho gastas, tom conversacional 1:1, tecnicas de PNL).

## Como funciona

- `src/brandVoice.js` guarda as regras de tom de voz da marca.
- `src/prompts.js` monta os prompts (system + user) usados na geracao.
- `src/generateContent.js` chama a API da Anthropic e retorna a(s) legenda(s).
- `src/index.js` e uma CLI para gerar legendas direto pelo terminal.
- `src/server.js` sobe uma API HTTP (`POST /generate`) pensada para ser chamada por um workflow n8n, facilitando plugar isso no resto da automacao.

## Instalacao

```bash
npm install
cp .env.example .env
# edite o .env e coloque sua ANTHROPIC_API_KEY
```

## Uso via CLI

```bash
npm run cli -- --topic "apostila de RPA" --formato reels --cta "link na bio"
```

Opcoes disponiveis: `--topic` (obrigatorio), `--formato` (feed | reels | stories | carrossel), `--campanha`, `--cta`, `--observacoes`, `--quantidade`.

## Uso via API (para integrar com n8n)

```bash
npm start
```

Depois chame:

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"topic": "apostila de RPA", "formato": "feed", "cta": "link na bio"}'
```

Resposta:

```json
{ "legendas": ["texto da legenda gerada..."] }
```

## Proximos passos sugeridos

- Adicionar historico de posts gerados (ex: Supabase) para nao repetir ideias.
- Adicionar geracao de variacoes A/B automaticas.
- Plugar direto num workflow n8n que publica no Instagram apos aprovacao.
