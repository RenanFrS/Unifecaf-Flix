const express = require('express');
const cors = require('cors');

const filmeRoutes = require('./routes/filmeRoutes');
const { rotaNaoEncontrada, tratadorDeErros } = require('./middlewares/errorHandler');

const app = express();

// Middlewares globais
app.use(cors());            // libera o acesso de outros dominios
app.use(express.json());    // habilita leitura de corpo em JSON

// Rota raiz com uma mensagem de boas-vindas
app.get('/', (req, res) => {
  res.status(200).json({
    api: 'UniFECAF Flix',
    versao: '1.0.0',
    mensagem: 'API de filmes funcionando! Use o prefixo /v1/controle-filmes',
    endpoints: [
      'GET /v1/controle-filmes/filme',
      'GET /v1/controle-filmes/filme/:id',
      'GET /v1/controle-filmes/filtro/filme?nome=xxx'
    ]
  });
});

// Rotas da aplicacao com o prefixo
app.use('/v1/controle-filmes', filmeRoutes);

// Tratamento de rota inexistente e de erros (sempre por ultimo)
app.use(rotaNaoEncontrada);
app.use(tratadorDeErros);

module.exports = app;
