const filmeModel = require('../models/filmeModel');

// Padroniza o formato das respostas da API.
function responder(res, statusCode, sucesso, dados, mensagem) {
  return res.status(statusCode).json({
    status: sucesso,
    status_code: statusCode,
    mensagem: mensagem || undefined,
    quantidade: Array.isArray(dados) ? dados.length : dados ? 1 : 0,
    filmes: dados
  });
}

const filmeController = {
  // GET /v1/controle-filmes/filme
  // Lista todos os filmes.
  async listarTodos(req, res) {
    try {
      const filmes = await filmeModel.listarTodos();

      if (filmes.length === 0) {
        return responder(res, 404, false, [], 'Nenhum filme encontrado.');
      }

      return responder(res, 200, true, filmes);
    } catch (erro) {
      console.error('Erro em listarTodos:', erro.message);
      return responder(res, 500, false, null, 'Erro interno no servidor.');
    }
  },

  // GET /v1/controle-filmes/filme/:id
  // Busca um filme pelo ID.
  async buscarPorId(req, res) {
    try {
      const id = req.params.id;

      // O ID precisa ser um numero inteiro positivo.
      if (!/^\d+$/.test(id)) {
        return responder(res, 400, false, null,
          'ID invalido. O ID deve ser um numero inteiro positivo.');
      }

      const filme = await filmeModel.buscarPorId(Number(id));

      if (!filme) {
        return responder(res, 404, false, null,
          `Nenhum filme encontrado com o ID ${id}.`);
      }

      return responder(res, 200, true, filme);
    } catch (erro) {
      console.error('Erro em buscarPorId:', erro.message);
      return responder(res, 500, false, null, 'Erro interno no servidor.');
    }
  },

  // GET /v1/controle-filmes/filtro/filme?nome=xxx
  // Filtra filmes por nome (ou parte do nome) ou sinopse.
  async filtrar(req, res) {
    try {
      const termo = (req.query.nome || '').trim();

      // O parametro "nome" e obrigatorio.
      if (termo.length === 0) {
        return responder(res, 400, false, null,
          'Informe o parametro de busca. Ex.: /filtro/filme?nome=matrix');
      }

      const filmes = await filmeModel.filtrarPorNomeOuSinopse(termo);

      if (filmes.length === 0) {
        return responder(res, 404, false, [],
          `Nenhum filme encontrado para o termo "${termo}".`);
      }

      return responder(res, 200, true, filmes);
    } catch (erro) {
      console.error('Erro em filtrar:', erro.message);
      return responder(res, 500, false, null, 'Erro interno no servidor.');
    }
  }
};

module.exports = filmeController;
