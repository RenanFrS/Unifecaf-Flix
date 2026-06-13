const mysql = require('mysql2/promise');
require('dotenv').config();

// Cria o pool de conexoes a partir das variaveis de ambiente (.env).
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'db_controle_filmes',
  waitForConnections: true, // aguarda uma conexao livre em vez de falhar
  connectionLimit: 10,       // numero maximo de conexoes simultaneas
  queueLimit: 0,             // 0 = fila ilimitada de requisicoes
  dateStrings: true          // retorna datas como string
});

// Testa a conexao quando o servidor inicia.
async function testarConexao() {
  try {
    const conexao = await pool.getConnection();
    console.log('Conexao com o banco de dados MySQL estabelecida com sucesso!');
    conexao.release(); // devolve a conexao para o pool
  } catch (erro) {
    console.error('Erro ao conectar no banco de dados MySQL:');
    console.error('   ->', erro.message);
    console.error('   Verifique se o MySQL esta rodando e se o arquivo .env esta correto.');
  }
}

module.exports = { pool, testarConexao };
