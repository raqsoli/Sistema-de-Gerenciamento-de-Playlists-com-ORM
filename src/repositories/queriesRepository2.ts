// 2.2 - CONSULTAS FOCADAS EM OTIMIZAÇÃO E DETALHE

import { prisma } from "../prismaClient";

/**
 * 1. Função que busca uma música por seu id e, em uma única operação de consulta, carrega automaticamente todos os detalhes do artista relacionado (EAGER LOADING).
 *    Eager Loading: design pattern that fetches all required related data upfront in a single query.
 */

export async function musicaComArtistaPorId(id: number) {
  return prisma.musica.findUnique({
    where: { id },      // Busca música
    include: {
      artista: true     // Faz o "JOIN" com o artista (“Além da música, quero expandir a relação artista”).
    }
  });
}

/**
 * 2. Função que calcula e retorna o tempo total de reprodução (SUM duracao_segundos) pra cada playlist no sistema. 
 *    Saída: nome da playlist, o username do dono e o tempo total de reprodução.
 */

export async function tempoTotalPorPlaylist() {     // Retorna as vars e a duração em segundos de cada muúsica - O SUM é aplicado no index 
  return prisma.playlist.findMany({
    select: {
      playlist_id: true,
      nome: true,
      usuario: {
        select: {
          username: true
        }
      },
      musica_playlist: {
        select: {
          musica: {
            select: {
              duracao_segundos: true            // Não deixa somar o campo de outra tabela usando o findMany(). Somamos no index. 
            }
          }
        }
      }
    }
  });
}

// SEGUNDA OPÇÃO DA FUNÇÃO 2
/**
     * return prisma.$queryRaw`
    SELECT 
      p.nome, 
      u.username, 
      SUM(m.duracao_segundos) as tempo_total
    FROM playlist p
    JOIN usuario u ON u.id = p.usuario_id
    JOIN musica_playlist mp ON mp.playlist_id = p.playlist_id
    JOIN musica m ON m.id = mp.musica_id
    GROUP BY p.playlist_id, u.username, p.nome;
    `;
 */

/**
 * 3. Função que lista todas as músicas cujo tempo de duração é menor que o tempo de duração médio de todas as músicas do seu próprio artista. 
 *    (ex: listar músicas do AC/DC que são mais curtas que a média do AC/DC).
 *    Resumo: AVG(duracao_segundos) por artista e comparação por linha (musica.duracao_segundos < média do artista)
 */

export async function musicasAbaixoDaMedia() {
  return prisma.musica.findMany({
    include: {
      artista: true
    }
  });
}

// SEGUNDA OPÇÃO DA FUNÇÃO 3
/**
 * 
  return prisma.$queryRaw`
    SELECT
      m.id,
      m.titulo,
      m.duracao_segundos,
      a.nome AS artista
    FROM musica m
    JOIN artista a ON a.id = m.artista_id
    WHERE m.duracao_segundos <
    (
      SELECT AVG(m2.duracao_segundos)
      FROM musica m2
      WHERE m2.artista_id = m.artista_id
    )
  `;
}
 */