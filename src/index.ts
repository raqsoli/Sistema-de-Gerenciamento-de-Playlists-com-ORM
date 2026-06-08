// TESTE INICIAL

import {
  criarPlaylist,
  adicionarMusicaNaPlaylist,
  listarMusicasDaPlaylist
} from "./repositories/playlistRepository";

async function main() {
  // cria uma playlist (pra um user existente)
  await criarPlaylist(10, 1, "Rock do Teste");

  // adiciona músicas na playlist (pra uma musica existente)
  await adicionarMusicaNaPlaylist(1, 10, 1, 1);
  await adicionarMusicaNaPlaylist(3, 10, 1, 2);

  // lista músicas da playlist
  const musicas = await listarMusicasDaPlaylist(10, 1);
  console.log(musicas);
}

main().catch(console.error);