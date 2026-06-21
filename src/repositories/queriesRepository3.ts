// 2.3 - CHAVES E JUNÇÕES COMPLEXAS 
// 2.4 - FUNÇÕES E SUBCONSULTAS

import { prisma } from "../prismaClient";

/**
 *  1. Função que lista o título de todas as músicas na playlist 'Rock do Pablo', incluindo a ordem_na_playlist de cada música.
 */

export async function musicasDaPlaylistRockDoPablo() {
  return prisma.musica_playlist.findMany({      // musica_playlist contém musica_id, playlist_id, usuario_id, ordem_na_playlist
    where: {
      playlist: {
        nome: "Rock do Pablo"                   // Busque registros de musica_playlist cuja playlist relacionada tenha nome igual a "Rock do Pablo".
      }
    },
    select: {
      ordem_na_playlist: true,
      musica: {
        select: {
          titulo: true                          // Para cada registro encontrado, traga também a música relacionada e mostre apenas o título.
        }
      }
    },
    orderBy: {
      ordem_na_playlist: "asc"
    }
  });
}

/**
 *   2. Chave Composta Invertida: Função que encontra o username do usuário que é o dono da playlist que contém a musica 'Bohemian Rhapsody'. 
 *      O filtro deve começar pela MUSICA e navegar de volta para o USUARIO.
 *      Caminho: Música -> Musica_Playlist -> Playlist -> Usuário
 */

// As relações já estão definidas no schema, então não precisamos escrever nenhum JOIN manualmente.

export async function donoDaMusicaBohemian() {
    return prisma.musica.findFirst({      // findFirst(): encontra o primeiro registro que satisfaça a condição ("Bohemian Rhapsody").
      where: {
        titulo: "Bohemian Rhapsody"
      },
      select: {
        titulo: true,
        musica_playlist: {                // Traz todos os registros da tabela de junção relacionados a essa música.
          select: {
            playlist: {                   // Para cada vínculo encontrado, mostre a playlist correspondente.
              select: {
                nome: true, 
                usuario: {
                  select: {
                    username: true
                  }
                }
              }
            }
          }
        }
      }
    });
  }

/**
 *  3. Rank de Popularidade de Artistas: Função que lista todos os artistas e seu ranking baseado no número de playlists em que suas músicas estão presentes.
 *     (O Artista com músicas na maior quantidade de playlists fica em 1º).
 */

// Prisma não possui uma operação simples para: navegar por vários relacionamentos, contar playlists distintas, agrupar por artista e gerar ranking.

export async function rankArtistas() {
  return prisma.artista.findMany({
    select: {
      nome: true,                 // Seleciona o nome da banda da tabela artista.
      musica: {                   // Retorna todas as músicas daquele artista.
        select: {
          musica_playlist: {      // Chegamos às playlists onde cada música aparece.
            select: {
              playlist_id: true,  // Cada registro de playlist é identificado por esses dois valores (chave composta).
              usuario_id: true
            }
          }
        }
      }
    }
  });
}

// SEGUNDA OPÇÃO DA FUNÇÃO 03
/**
 * return prisma.$queryRaw`
    SELECT
        a.nome,
        COUNT(DISTINCT (mp.playlist_id, mp.usuario_id)) AS total_playlists
    FROM artista a
    LEFT JOIN musica m
        ON m.artista_id = a.id
    LEFT JOIN musica_playlist mp
        ON mp.musica_id = m.id
    GROUP BY a.id, a.nome
    ORDER BY total_playlists DESC
  `;
}
 */

/**
 * 2. Função que lista todas as músicas do artista 'Led Zeppelin' cuja duração é maior que a duração da música mais longa do artista 'Queen'.
 *    Aqui conseguimos usar o aggregate porque o cálculo da consulta envolve apenas uma tabela "MUSICA" e um campo numérico dela ("duracao_segundos").
 */

export async function ledZeppelinVsQueen() {
    const queenMax = await prisma.musica.aggregate({ // await = envia a consulta para o PostgreSQL e espera a resposta. | aggregate faz a agregação desse resultado.
      where: {
        artista: {
          nome: "Queen"
        }
      },
      _max: {
        duracao_segundos: true        // Acha a música mais longa (maior duracao_segundos).
      }
    });
  
    return {
      queen_max: queenMax._max,       // Contém o valor do select de cima ^^.
  
      musicas: await prisma.musica.findMany({ // 
        where: {
          artista: {
            nome: "Led Zeppelin"
          },
          duracao_segundos: {
            gt: queenMax._max.duracao_segundos || 0   // gt: GREATER THAN (>) | || 0 é para caso não tenha nenhuma música do Queen.
          }
        },
        select: {
          titulo: true,
          duracao_segundos: true
        }
      })
    };
  }