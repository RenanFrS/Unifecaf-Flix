const { pool } = require('../config/database');

// Colunas retornadas em todas as consultas.
const COLUNAS = `
  id,
  nome,
  sinopse,
  duracao,
  data_lancamento,
  foto_capa,
  nota,
  diretor,
  genero,
  trailer
`;

const filmeModel = {
  // Retorna todos os filmes cadastrados, ordenados por nome.
  async listarTodos() {
    const sql = `SELECT ${COLUNAS} FROM tbl_filme ORDER BY nome ASC;`;
    const [linhas] = await pool.query(sql);
    return linhas;
  },

  // Busca um filme pelo seu ID.
  async buscarPorId(id) {
    const sql = `SELECT ${COLUNAS} FROM tbl_filme WHERE id = ? LIMIT 1;`;
    const [linhas] = await pool.query(sql, [id]);
    return linhas[0];
  },

  // Filtra filmes cujo nome ou sinopse contenham o termo buscado.
  async filtrarPorNomeOuSinopse(termo) {
    const sql = `
      SELECT ${COLUNAS}
      FROM tbl_filme
      WHERE nome LIKE ? OR sinopse LIKE ?
      ORDER BY nome ASC;
    `;
    const curinga = `%${termo}%`;
    const [linhas] = await pool.query(sql, [curinga, curinga]);
    return linhas;
  }
};

module.exports = filmeModel;
