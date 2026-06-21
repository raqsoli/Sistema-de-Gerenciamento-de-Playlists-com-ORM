// 2.5 - TESTE DE TRANSAÇÕES E CONCORRÊNCIA

/**
 * Transação: um conjunto de operações que o banco trata como uma única unidade de trabalho.
 * Nesse caso, existem duas operações:
 *      Remover a música da playlist origem
 *      Adicionar a música na playlist destino
 * Se uma delas falhar, não podemos deixar o banco em estado inconsistente.
 */

import { prisma } from "../prismaClient";

type TransferenciaParams = {
  musica_id: number;
  playlist_origem_id: number;
  playlist_destino_id: number;
  usuario_id: number;
};

export async function transferirMusicaEntrePlaylists({musica_id, playlist_origem_id, playlist_destino_id, usuario_id}: TransferenciaParams) {
  return prisma.$transaction(async (tx) => { // BEGIN

    // 1. Busca a música
    const musica = await tx.musica.findUnique({ // tx. é um clienye especial para transações (prisma.) | findUnique porque é uma chave primária.
      where: { id: musica_id },
      select: {
        id: true,
        titulo: true
      }
    });

    if (!musica) {
      throw new Error("Música não encontrada"); // Se ele não encontrar, faz ROLLBACK (desfaz tudo que já tinha sido executado.).
    }

    // 2. Playlist origem
    const playlistOrigem = await tx.playlist.findUnique({   // Isso é uma chave composta (playlist_id, usuario_id).
      where: {
        playlist_id_usuario_id: {               // Onde a chave composta é igual a: 
          playlist_id: playlist_origem_id,
          usuario_id
        }
      },
      select: {
        playlist_id: true,
        nome: true
      }
    });

    if (!playlistOrigem) {
      throw new Error("Playlist origem não encontrada");  // Se ele não encontrar, faz ROLLBACK.
    }

    // 3. Playlist destino
    const playlistDestino = await tx.playlist.findUnique({
      where: {
        playlist_id_usuario_id: {
          playlist_id: playlist_destino_id,
          usuario_id
        }
      },
      select: {
        playlist_id: true,
        nome: true
      }
    });

    if (!playlistDestino) {
      throw new Error("Playlist destino não encontrada");
    }

    // 4. Estado antes (só fizemos pra mostrar na saída)
    const antes = await tx.musica_playlist.findMany({
      where: {
        playlist_id: playlist_destino_id,
        usuario_id
      },
      include: {
        musica: true
      },
      orderBy: {
        ordem_na_playlist: "asc"
      }
    });

    // 5. Remove vínculo origem 
    await tx.musica_playlist.deleteMany({ // deleteMany porque vamos deletar uma chave composta (musica_id, playlist_id, usuario_id)
      where: {
        musica_id: musica_id,
        playlist_id: playlist_origem_id,
        usuario_id: usuario_id
      }
    });

    // 6. Próxima ordem na destino (devemos manter a ordem da playlist)
    const maxOrdem = await tx.musica_playlist.aggregate({
      _max: {
        ordem_na_playlist: true
      },
      where: {
        playlist_id: playlist_destino_id,
        usuario_id
      }
    });

    const novaOrdem = (maxOrdem._max.ordem_na_playlist ?? 0) + 1;

    // 7. Insere na nova playlist (.create)
    await tx.musica_playlist.create({
      data: {
        musica_id,
        playlist_id: playlist_destino_id,
        usuario_id,
        ordem_na_playlist: novaOrdem
      }
    });

    // 8. Estado depois
    const depois = await tx.musica_playlist.findMany({
      where: {
        playlist_id: playlist_destino_id,
        usuario_id
      },
      include: {
        musica: true
      },
      orderBy: {
        ordem_na_playlist: "asc"
      }
    });

    return {
      musica,
      playlistOrigem,
      playlistDestino,
      antes,
      depois
    };
  });
}