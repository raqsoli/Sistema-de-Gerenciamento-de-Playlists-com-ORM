// CRIAÇÃO DE PLAYLIST

import { criarPlaylist } from "./repositories/playlistRepository";

// CREATE: cria uma nova playlist
async function main() {
  const playlist = await criarPlaylist(
    20,
    1,
    "Clássicos do Alexandre"
  );

  console.log("Playlist criada:", playlist);
}

main().catch(console.error);