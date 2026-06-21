/**
 * Testes 2.1 - CONSULTAS FOCADAS EM RELACIONAMENTOS (NAVEGAÇÃO E FILTRO)
 * Consultas: queriesRepository.ts
 */

import {playlistsPorUsuario, musicasDeUsuarioEArtista, contagemMusicasPorPlaylist, artistasSemPlaylist} from "./repositories/queriesRepository";
  
  async function main() {
   
    /** ==============================
     *  1. PLAYLISTS POR USUÁRIO
     *  ==============================
     */

    console.log("\n==============================");
    console.log("CONSULTA 1 - PLAYLISTS DO USUARIO");
    console.log("==============================");
  
    const p1 = await playlistsPorUsuario("Pablo");
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(p1, null, 2));
  
    const p1Simples = p1.map((item) => ({
      playlist: item.nome,
      data_criacao: item.data_criacao,
      usuario: item.usuario.username
    }));
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(p1Simples);
  
    /** ==============================
     *  2. MÚSICAS EM PLAYLIST + ARTISTA
     *  ==============================
     */

    console.log("\n==============================");
    console.log("CONSULTA 2 - MUSICAS POR USUARIO E ARTISTA");
    console.log("==============================");
  
    const p2 = await musicasDeUsuarioEArtista("Josue", "Led Zeppelin");
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(p2, null, 2));
  
    const p2Simples = p2.map((item) => ({
      musica: item.musica.titulo,
      artista: item.musica.artista.nome,
      playlist: item.playlist.nome,
      usuario: item.playlist.usuario.username
    }));
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(p2Simples);
  
    /** ==============================
     *  3. CONTAGEM DE MÚSICAS POR PLAYLIST
     *  ==============================
     */

    console.log("\n==============================");
    console.log("CONSULTA 3 - CONTAGEM DE MUSICAS POR PLAYLIST");
    console.log("==============================");
  
    const p3 = await contagemMusicasPorPlaylist();
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(p3, null, 2));
  
    const p3Simples = p3.map((item) => ({
      playlist_id: item.playlist_id,
      playlist: item.nome,
      total_musicas: item._count.musica_playlist
    }));
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(p3Simples);
  
    /** ==============================
     *  4. ARTISTAS SEM PLAYLIST
     *  ==============================
     */

    console.log("\n==============================");
    console.log("CONSULTA 4 - ARTISTAS SEM PLAYLIST");
    console.log("==============================");
  
    const p4 = await artistasSemPlaylist();
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(p4, null, 2));
  
    const p4Simples = p4.map((item) => ({
      artista: item.nome,
      nacionalidade: item.nacionalidade
    }));
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(p4Simples);
  }
  
  main().catch(console.error);