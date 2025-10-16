/* Node.js + Express example to create a Mercado Pago preference
 * Usage:
 * 1. npm init -y
 * 2. npm i express cors body-parser mercadopago
 * 3. Set environment variable: MERCADOPAGO_ACCESS_TOKEN=SEU_ACCESS_TOKEN
 * 4. node server.js
 *
 * This server exposes POST /create_preference which accepts { cart: [...] } and returns preference.init_point
 */

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mercadopago = require('mercadopago');

const app = express();
app.use(cors());
app.use(bodyParser.json());

if(!process.env.MERCADOPAGO_ACCESS_TOKEN){
  console.warn("⚠️ Variável MERCADOPAGO_ACCESS_TOKEN não definida. Configure antes de usar.");
} else {
  mercadopago.configure({
    access_token: process.env.MERCADOPAGO_ACCESS_TOKEN
  });
}

app.post('/create_preference', async (req, res) => {
  try {
    const cart = req.body.cart || [];
    if(!Array.isArray(cart) || cart.length===0){
      return res.status(400).json({ error: 'Carrinho vazio' });
    }
    const items = cart.map(i=>({
      title: i.nome,
      quantity: i.quantidade,
      unit_price: Number(i.preco)
    }));
    const preference = {
      items,
      back_urls: {
        success: "http://localhost:3000/success",
        failure: "http://localhost:3000/failure",
        pending: "http://localhost:3000/pending"
      },
      auto_return: "approved"
    };
    const mpRes = await mercadopago.preferences.create(preference);
    return res.json({ init_point: mpRes.body.init_point, id: mpRes.body.id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Erro criando preferência' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`Server rodando na porta ${PORT}`));
