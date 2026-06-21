/**
 * Testes 2.5 - TESTE DE TRANSAÇÕES E CONCORRÊNCIA
 * Consultas: queriesRepository4.ts
 */

import { prisma } from "./prismaClient";
import { transferirMusicaEntrePlaylists } from "./repositories/queriesRepository4";

async function main() {
  console.log("\n==================================================");
  console.log("TRANSFERÊNCIA ATÔMICA DE MÚSICA");
  console.log("==================================================");

  // 1) busca música
  const musica = await prisma.musica.findFirst({
    where: { titulo: "Highway To Hell" }
  });

  if (!musica) {
    throw new Error("Música não encontrada");
  }

  // 2) buscar usuário Pablo
  const pablo = await prisma.usuario.findFirst({
    where: { username: "Pablo" }
  });

  if (!pablo) {
    throw new Error("Usuário não encontrado");
  }

  // 3) busca playlists
  const rock = await prisma.playlist.findFirst({
    where: {
      nome: "Rock do Pablo",
      usuario_id: pablo.id
    }
  });

  const heavy = await prisma.playlist.findFirst({
    where: {
      nome: "Heavy Riffs",
      usuario_id: pablo.id
    }
  });

  if (!rock || !heavy) {
    throw new Error("Playlists não encontradas");
  }

  // 4) executa transação
  const result = await transferirMusicaEntrePlaylists({
    musica_id: musica.id,
    playlist_origem_id: rock.playlist_id,
    playlist_destino_id: heavy.playlist_id,
    usuario_id: pablo.id
  });

  // saídas
  console.log("\n=== MÚSICA MOVIDA ===");
  console.log({
    id: result.musica.id,
    titulo: result.musica.titulo
  });

  console.log("\n=== ORIGEM ===");
  console.log(result.playlistOrigem);

  console.log("\n=== DESTINO ===");
  console.log(result.playlistDestino);

  console.log("\n=== ANTES ===");
  console.log(result.antes.map((m) => m.musica.titulo));

  console.log("\n=== DEPOIS ===");
  console.log(result.depois.map((m) => m.musica.titulo));
}

main().catch((e) => {
  console.error(e);
});