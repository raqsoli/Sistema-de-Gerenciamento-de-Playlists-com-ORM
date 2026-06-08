// TESTE N:N (adicionar + remover músicas)

import {
    adicionarMusicaNaPlaylist,
    removerMusicaDaPlaylist,
    listarMusicasDaPlaylist
  } from "./repositories/playlistRepository";
  
  async function main() {
    console.log("=== ADICIONANDO MUSICAS ===");
  
    await adicionarMusicaNaPlaylist(1, 20, 1, 1);
    await adicionarMusicaNaPlaylist(3, 20, 1, 2);
  
    const antesRemover = await listarMusicasDaPlaylist(20, 1);
    console.log("Antes remover:", antesRemover);
  
    console.log("\n=== REMOVENDO MUSICA ===");
  
    await removerMusicaDaPlaylist(1, 20, 1);
  
    const depoisRemover = await listarMusicasDaPlaylist(20, 1);
    console.log("Depois remover:", depoisRemover);
  }
  
  main().catch(console.error);