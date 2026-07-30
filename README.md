# Pão da Hora — Landing page (ponte Meta ADS → WhatsApp)

Página estática, responsiva e leve, feita para receber o tráfego do Meta Ads e
levar o cliente para o WhatsApp (evitando o clique direto que o Meta vem
bloqueando). Direção "forno cinematográfico": preto-café quente + brasa âmbar,
**fotografia real** como protagonista e **liquid glass** (vidro líquido estilo
Apple) nas vitrines, navbar e botões. Tipografia editorial (Fraunces + Manrope),
ícones de traço, zero emoji. Cardápio com as fotos reais e vários pontos de
conversão para o WhatsApp.

## Como ver localmente

Só abrir o `index.html` no navegador **já funciona**. Se o 3D não aparecer ao
abrir via `file://` (alguns navegadores bloqueiam), rode um servidor local:

```bash
# dentro da pasta site/
python -m http.server 5500
# abre http://localhost:5500
```

## Estrutura

```
site/
├── index.html            # a página
├── css/styles.css        # estilos (identidade + liquid glass)
├── js/
│   └── main.js           # links do WhatsApp + parallax + reveals
├── assets/img/           # logo + fotos otimizadas + og-image
├── netlify.toml          # config de deploy
└── robots.txt
```

## Publicar no GitHub + Netlify

1. Suba a pasta `site/` (ou o repositório inteiro) para o GitHub.
2. No Netlify: **Add new site → Import from GitHub** → escolha o repo.
   - Se o repo tiver a pasta `site/` na raiz, defina **Base directory: `site`**.
   - Build command: *(vazio)* · Publish directory: `.`
3. Deploy. Pronto — pegue a URL e use no anúncio.

> Atalho: dá pra arrastar a pasta `site/` no https://app.netlify.com/drop para
> ver no ar em segundos, sem GitHub.

## O que trocar depois (fácil)

- **Número/mensagem do WhatsApp:** `js/main.js`, topo do arquivo
  (`WHATS_NUMBER` e `WHATS_MSG` + mensagens por categoria em `CTX_MSG`).
- **Horário de funcionamento:** hoje está "consulte pelo WhatsApp" em
  `index.html` (seção *Onde estamos*, procure o comentário `CONFIRMAR HORÁRIO`).
  Confirme o horário real com o cliente e substitua.
- **Fotos:** troque os arquivos em `assets/img/` mantendo os nomes.

## Notas

- WhatsApp de destino: **(61) 98561-2324** → `wa.me/5561985612324`.
- Telefone fixo exibido: (61) 3483-7179.
- Endereço: Quadra 04, Loja 2,5 — Sobradinho, Brasília — DF.
- Instagram: https://www.instagram.com/paodahorasobradinho/
- Sem dependências de build nem bibliotecas externas (só HTML/CSS/JS e as
  fontes do Google). Liquid glass feito à mão em CSS + filtro SVG.
