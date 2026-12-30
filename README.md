# abicca-e-correiapicoli-advocacia

Última atualização: 30/12/2026.

| Pasta | Conteúdo |
|---|---|
| `abicca/reels/consulta-nacional` | Projeto do vídeo sobre a Consulta Nacional da ABNT: roteiro, cenas e configuração |
| `abicca/reels/entrega` | Vídeo, capa, legendas e ficha da peça IG-20261230-01 (rascunho, aguardando aprovação) |
| `abicca/site` | Propostas de `llms.txt` e de metadados para a página inicial |

## Gerar o vídeo de novo

Requer Node.js 20.11 ou mais novo, ffmpeg, Chrome e espeak-ng.

```bash
npx --yes explainroo doctor --fetch --language pt-br
npx --yes explainroo voice abicca/reels/consulta-nacional
npx --yes explainroo check abicca/reels/consulta-nacional
npx --yes explainroo render abicca/reels/consulta-nacional
```

Atrás de um proxy, defina antes `NODE_USE_ENV_PROXY=1`.
