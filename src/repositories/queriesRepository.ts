// 2.1 - CONSULTAS FOCADAS EM RELACIONAMENTOS (NAVEGAÇÃO E FILTRO)

import { prisma } from "../prismaClient";

/**
 * 1. Função que lista todas as playlists de um usuário específico, usando o username como filtro (ex: 'Pablo'). 
 *    O retorno deve incluir o nome da Playlist e a data de criação.
 *    (JOIN: usuario -> playlist)
 */

export async function playlistsPorUsuario(username: string) {
  return prisma.playlist.findMany({  // Gera um client que realiza essa consulta.
    where: {
      usuario: {               // Aqui é a relação (playlist <-> usuário).
        username: username
      }
    },
    select: {
      nome: true,
      data_criacao: true,
      usuario: {              // "Do usuário relacionado (do resultado) traga o username". 
        select: {
          username: true
        }
      }
    }
  });
}

/**
 * 2. Função que encontra todas as músicas que pertencem a qualquer playlist criada por um usuário específico e cujo artista seja 'Queen'. 
 *    Resumo: músicas em playlists de um usuário específico e cujo artista seja "x".
 *    Caminho: usuario -> playlist -> musica_playlist -> musica -> artista
 */
 
export async function musicasDeUsuarioEArtista(username: string, artistaNome: string) {
  return prisma.musica_playlist.findMany({
    where: {
      playlist: {
        usuario: {
          username
        }
      },
      musica: {
        artista: {
          nome: artistaNome
        }
      }
    },
    select: {
      musica: {
        select: {
          titulo: true,
          artista: {
            select: {
              nome: true
            }
          }
        }
      },
      playlist: {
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
  });
}

/**
 * 3. Função que lista o nome de todas as Playlists e o número total de músicas que cada uma contém. 
 *    A listagem deve ser ordenada da Playlist mais longa para a mais curta. 
 *    Resumo: Agregação + ORDER BY
 */

export async function contagemMusicasPorPlaylist() {
  return prisma.playlist.findMany({
    select: {                         // Busca playlists from PLAYLIST e SELECT
      playlist_id: true, 
      nome: true,
      _count: {
        select: {
          musica_playlist: true       // Para cada playlist, quantos registros existem na relação MUSICA_PLAYLIST (quantas músicas estão ligadas a essa playlist)
        }
      }
    },
    orderBy: {
      musica_playlist: {
        _count: "desc"
      }
    }
  });
}

/**
 * 4. Função que identifica e lista todos os artistas que não possuem nenhuma de suas músicas adicionadas a nenhuma playlist no sistema.
 *    (Foco em operadores NOT IN, LEFT JOIN ou EXCEPT).
 */
export async function artistasSemPlaylist() {
  return prisma.artista.findMany({
    where: {
      musica: {
        none: {                 // Música não pode estar aqui dentro: 
          musica_playlist: {    
            some: {}            // Procura se a música tem alguma relação com alguma playlist (rel: MUSICA_PLAYLIST) 
          }
        }
      }
    }
  });
}