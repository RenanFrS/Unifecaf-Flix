require('dotenv').config();
const app = require('./src/app');
const { testarConexao } = require('./src/config/database');

const PORT = process.env.PORT || 8080;

// Sobe o servidor e testa a conexao com o banco ao iniciar.
app.listen(PORT, async () => {
  console.log('API UniFECAF Flix iniciada!');
  console.log(`Servidor rodando em: http://localhost:${PORT}`);
  await testarConexao();
});
