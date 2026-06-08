import { prisma } from "../prismaClient";

// CREATE PLAYLIST
export async function criarPlaylist(
  playlist_id: number,
  usuario_id: number,
  nome: string
) {
  return prisma.playlist.create({
    data: {
      playlist_id,
      usuario_id,
      nome
    }
  });
}

// ADICIONAR MUSICA NA PLAYLIST (N:N)
export async function adicionarMusicaNaPlaylist(
  musica_id: number,
  playlist_id: number,
  usuario_id: number,
  ordem_na_playlist: number
) {
  return prisma.musica_playlist.create({
    data: {
      musica_id,
      playlist_id,
      usuario_id,
      ordem_na_playlist
    }
  });
}

// REMOVER MUSICA DA PLAYLIST
export async function removerMusicaDaPlaylist(
  musica_id: number,
  playlist_id: number,
  usuario_id: number
) {
  return prisma.musica_playlist.delete({
    where: {
      musica_id_playlist_id_usuario_id: {
        musica_id,
        playlist_id,
        usuario_id
      }
    }
  });
}

// LISTAR MUSICAS DE UMA PLAYLIST
export async function listarMusicasDaPlaylist(
  playlist_id: number,
  usuario_id: number
) {
  return prisma.musica_playlist.findMany({
    where: {
      playlist_id,
      usuario_id
    },
    include: {
      musica: true
    },
    orderBy: {
      ordem_na_playlist: "asc"
    }
  });
}