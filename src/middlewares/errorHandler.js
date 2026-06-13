// Executado quando nenhuma rota corresponde a URL solicitada.
function rotaNaoEncontrada(req, res, next) {
  res.status(404).json({
    status: false,
    status_code: 404,
    mensagem: `Rota nao encontrada: ${req.method} ${req.originalUrl}`
  });
}

// Executado quando ocorre um erro nao capturado em algum lugar.
function tratadorDeErros(erro, req, res, next) {
  console.error('Erro nao tratado:', erro.message);
  res.status(500).json({
    status: false,
    status_code: 500,
    mensagem: 'Ocorreu um erro interno no servidor.'
  });
}

module.exports = { rotaNaoEncontrada, tratadorDeErros };
