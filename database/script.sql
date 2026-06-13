
-- 1) Criacao do banco de dados
CREATE DATABASE IF NOT EXISTS db_controle_filmes
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_general_ci;

USE db_controle_filmes;

-- 2) Criacao da tabela de filmes
DROP TABLE IF EXISTS tbl_filme;

CREATE TABLE tbl_filme (
  id              INT          NOT NULL AUTO_INCREMENT,
  nome            VARCHAR(150) NOT NULL,
  sinopse         TEXT         NOT NULL,
  duracao         TIME             NULL,
  data_lancamento DATE             NULL,
  foto_capa       VARCHAR(500)     NULL,
  nota            DECIMAL(3,1)     NULL,
  diretor         VARCHAR(150)     NULL,
  genero          VARCHAR(100)     NULL,
  trailer         VARCHAR(500)     NULL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

-- 3) Insercao dos dados (carga inicial)
INSERT INTO tbl_filme
  (nome, sinopse, duracao, data_lancamento, foto_capa, nota, diretor, genero, trailer)
VALUES
  ('Matrix',
   'Um programador descobre que a realidade em que vive e uma simulacao e passa a integrar a resistencia humana contra as maquinas.',
   '02:16:00', '1999-05-21',
   'https://image.tmdb.org/t/p/w500/matrix.jpg', 8.7,
   'Lana e Lilly Wachowski', 'Ficcao Cientifica',
   'https://www.youtube.com/watch?v=vKQi3bBA1y8'),

  ('A Origem',
   'Um ladrao especializado em invadir sonhos recebe a missao de plantar uma ideia na mente de um alvo em vez de roubar segredos.',
   '02:28:00', '2010-07-16',
   'https://image.tmdb.org/t/p/w500/inception.jpg', 8.8,
   'Christopher Nolan', 'Ficcao Cientifica',
   'https://www.youtube.com/watch?v=YoHD9XEInc0'),

  ('Interestelar',
   'Com a Terra em colapso, um grupo de exploradores atravessa um buraco de minhoca em busca de um novo lar para a humanidade.',
   '02:49:00', '2014-11-06',
   'https://image.tmdb.org/t/p/w500/interstellar.jpg', 8.6,
   'Christopher Nolan', 'Ficcao Cientifica',
   'https://www.youtube.com/watch?v=zSWdZVtXT7E'),

  ('O Senhor dos Aneis: A Sociedade do Anel',
   'Um jovem hobbit herda um anel poderoso e parte em uma jornada perigosa para destrui-lo e salvar a Terra-Media.',
   '02:58:00', '2001-12-19',
   'https://image.tmdb.org/t/p/w500/lotr.jpg', 8.8,
   'Peter Jackson', 'Fantasia',
   'https://www.youtube.com/watch?v=V75dMMIW2B4'),

  ('Forrest Gump: O Contador de Historias',
   'Um homem de coracao simples atravessa decadas da historia americana e marca a vida de todos que cruzam o seu caminho.',
   '02:22:00', '1994-07-06',
   'https://image.tmdb.org/t/p/w500/forrestgump.jpg', 8.8,
   'Robert Zemeckis', 'Drama',
   'https://www.youtube.com/watch?v=bLvqoHBptjg'),

  ('Cidade de Deus',
   'Dois jovens crescem em uma favela do Rio de Janeiro e seguem caminhos opostos em meio a violencia do trafico.',
   '02:10:00', '2002-08-30',
   'https://image.tmdb.org/t/p/w500/cidadededeus.jpg', 8.6,
   'Fernando Meirelles', 'Drama',
   'https://www.youtube.com/watch?v=dvNHmZW830g'),

  ('Parasita',
   'Uma familia pobre se infiltra aos poucos na rotina de uma familia rica, ate que um segredo ameaca destruir o plano.',
   '02:12:00', '2019-05-30',
   'https://image.tmdb.org/t/p/w500/parasita.jpg', 8.5,
   'Bong Joon-ho', 'Suspense',
   'https://www.youtube.com/watch?v=5xH0HfJHsaY'),

  ('Coringa',
   'Um comediante fracassado e marginalizado pela sociedade mergulha no caos e da origem a um icone do crime.',
   '02:02:00', '2019-10-03',
   'https://image.tmdb.org/t/p/w500/coringa.jpg', 8.4,
   'Todd Phillips', 'Drama',
   'https://www.youtube.com/watch?v=zAGVQLHvwOY'),

  ('Vingadores: Ultimato',
   'Os herois remanescentes se unem em uma ultima tentativa de reverter a destruicao causada por um inimigo poderoso.',
   '03:01:00', '2019-04-25',
   'https://image.tmdb.org/t/p/w500/ultimato.jpg', 8.3,
   'Anthony e Joe Russo', 'Acao',
   'https://www.youtube.com/watch?v=TcMBFSGVi1c'),

  ('Toy Story',
   'Brinquedos ganham vida quando os humanos nao estao por perto, e a chegada de um novo favorito gera ciume e aventura.',
   '01:21:00', '1995-11-22',
   'https://image.tmdb.org/t/p/w500/toystory.jpg', 8.3,
   'John Lasseter', 'Animacao',
   'https://www.youtube.com/watch?v=v-PjgYDrg70'),

  ('Bacurau',
   'Os moradores de um pequeno povoado no sertao percebem que sua cidade sumiu do mapa e precisam se defender de uma ameaca misteriosa.',
   '02:11:00', '2019-08-29',
   'https://image.tmdb.org/t/p/w500/bacurau.jpg', 7.4,
   'Kleber Mendonca Filho e Juliano Dornelles', 'Suspense',
   'https://www.youtube.com/watch?v=53Z1Vg45cks'),

  ('Pantera Negra',
   'Apos a morte do pai, um principe assume o trono de uma nacao tecnologicamente avancada e precisa proteger seu povo de uma ameaca interna.',
   '02:14:00', '2018-02-16',
   'https://image.tmdb.org/t/p/w500/pantera.jpg', 7.3,
   'Ryan Coogler', 'Acao',
   'https://www.youtube.com/watch?v=xjDjIWPwcPU');
