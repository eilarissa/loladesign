# Loja de Impressos — Starter (Front + Backend exemplo)

Projeto simples para começar sua lojinha de impressos. Contém:
- Frontend estático: `index.html`, `css/style.css`, `js/app.js`
  - Carrinho no `localStorage`
  - Botão para criar preferência no Mercado Pago (chama `/create_preference`)
- Backend de exemplo (Node.js + Express): `server/server.js`
  - Cria uma preferência no Mercado Pago e retorna `init_point` para redirecionamento.

## Como usar (frontend)
1. Abra `index.html` no navegador (ou hospede num serviço estático como Netlify/Vercel).
2. Adicione produtos no carrinho e use "Pagar (Simular)" para testar localmente.

## Como configurar pagamentos reais com Mercado Pago (backend)
1. Crie conta no Mercado Pago e gere um Access Token.
2. No servidor, defina a variável de ambiente `MERCADOPAGO_ACCESS_TOKEN`.
3. Instale dependências:
   ```bash
   cd server
   npm init -y
   npm i express cors body-parser mercadopago
   ```
4. Rode:
   ```bash
   MERCADOPAGO_ACCESS_TOKEN=SEU_TOKEN node server.js
   ```
5. Hospede o backend (Render, Railway, Heroku ou seu VPS). Ajuste a URL em `js/app.js` se não usar raiz (`/create_preference`).

## Hospedagem recomendada
- Frontend: Netlify, Vercel, GitHub Pages
- Backend: Render, Railway, Heroku, DigitalOcean App Platform

## Observações de segurança
- **Nunca** exponha seu `access_token` no frontend.
- Use HTTPS em produção.
- Valide e normalize dados no backend.

---

Se quiser, eu posso:
- Gerar uma versão com seu branding (cores, logo, paleta).
- Transformar do frontend em tema WordPress (componentes prontos).
- Gerar o deploy pronto no Netlify + Render (mostro os passos).
