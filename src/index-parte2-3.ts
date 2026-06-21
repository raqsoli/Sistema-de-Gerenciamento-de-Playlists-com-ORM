/**
 * Testes 2.3 e 2.4 - CHAVES, JUNÇÕES COMPLEXAS, FUNÇÕES E SUBCONSULTAS
 * Consultas: queriesRepository3.ts
 */

import {musicasDaPlaylistRockDoPablo, donoDaMusicaBohemian, rankArtistas, ledZeppelinVsQueen} from "./repositories/queriesRepository3";
  
  function printSection(title: string) {
    console.log("\n==================================================");
    console.log(title);
    console.log("==================================================");
  }
  
  async function main() {

    /**
     * =========================
     * 1 - MUSICAS DA PLAYLIST
     * =========================
     */

    printSection("2.3.1 - MUSICAS DA PLAYLIST ROCK DO PABLO");
  
    const q1 = await musicasDaPlaylistRockDoPablo();
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(q1, null, 2));
  
    const q1Simple = q1.map((item) => ({
      musica: item.musica.titulo,
      ordem: item.ordem_na_playlist
    }));
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(q1Simple);
  
    /**
     * =========================
     * 2 - CHAVE INVERTIDA
     * =========================
     */

    printSection("2.3.2 - DONO DA MUSICA BOHEMIAN RAPHOSDY");
  
    const q2 = await donoDaMusicaBohemian();
  
    console.log("\n--- SQL GERADO ---");
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(q2, null, 2));
  
    const q2Simple =
      q2?.musica_playlist?.map((mp) => ({
        musica: q2.titulo,
        playlist: mp.playlist.nome,
        usuario: mp.playlist.usuario.username
      })) ?? [];
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(q2Simple);
  
    /**
     * =========================
     * 3 - RANK ARTISTAS
     * =========================
     */

    printSection("2.4.1 - RANK ARTISTAS");
  
    const q3 = await rankArtistas();
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(q3, null, 2));
  
    const ranking = q3
      // Percorre cada artista
      .map((a) => ({
        artista: a.nome,

        // Cria um Set para eliminar playlists repetidas
        total_playlists: new Set(

          // Junta todas as playlists de todas as músicas do artista
          a.musica.flatMap((m) =>

          // Pega somente o playlist_id
            m.musica_playlist.map((mp) => mp.playlist_id)
          )
        ).size // Quantidade de playlists únicas
      }))

      // Ordena
      .sort((a, b) => b.total_playlists - a.total_playlists)

      // Gera a posição no ranking
      .map((a, i) => ({
        rank: i + 1,
        ...a
      }));
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(ranking);
  
    /**
     * =========================
     * 4 - QUEEN VS LED ZEPPELIN
     * =========================
     */

    printSection("2.4.2 - LED ZEPPELIN VS QUEEN");
  
    const q4 = await ledZeppelinVsQueen();
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(q4, null, 2));
  
    const q4Simple = {
      musica_mais_longa_queen: q4.queen_max,
  
      musicas_led_zeppelin: q4.musicas.map((m) => ({
        musica: m.titulo,
        duracao: m.duracao_segundos
      }))
    };
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(q4Simple);
  
    console.log("\nFim da execução");
  }
  
  main().catch(console.error);