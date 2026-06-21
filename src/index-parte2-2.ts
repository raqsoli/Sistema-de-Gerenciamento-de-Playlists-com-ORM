/**
 * Testes 2.2 - CONSULTAS FOCADAS EM OTIMIZAÇÃO E DETALHE
 * Consultas: queriesRepository2.ts
 */

import {musicaComArtistaPorId, tempoTotalPorPlaylist, musicasAbaixoDaMedia} from "./repositories/queriesRepository2";
  
  async function main() {

    /** ==============================
     *  1. DETALHES DA MÚSICA
     *  ==============================
     */

    console.log("\n==============================");
    console.log("CONSULTA 1 - MUSICA COM ARTISTA (EAGER LOADING)");
    console.log("==============================");
  
    const p1 = await musicaComArtistaPorId(1);
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(p1, null, 2));
  
    const p1Simples = p1
      ? {
          musica: p1.titulo,
          artista: p1.artista.nome,
          duracao: p1.duracao_segundos
        }
      : null;
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(p1Simples);
  
    /** ==============================
     *  2. TEMPO TOTAL POR PLAYLIST
     *  ============================== 
     */

    console.log("\n==============================");
    console.log("CONSULTA 2 - TEMPO TOTAL POR PLAYLIST");
    console.log("==============================");
  
    const p2 = await tempoTotalPorPlaylist();
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(p2, null, 2));
  
    const p2Simples = p2.map((playlist) => {

      // Para cada playlist, percorremos todas as músicas associadas a ela e somamos suas durações.
      // reduce() = função JS que transforma vários valores em um único valor (várias durações em um único total).
      const total = playlist.musica_playlist.reduce((acc, item) => {

        // acc = acumulador da soma
        // item = música atual do loop
        return acc + item.musica.duracao_segundos;

      }, 0); // Começa a soma em 0
  
      return {
        playlist_id: playlist.playlist_id,
        playlist: playlist.nome,
        usuario: playlist.usuario.username,
        tempo_total_segundos: total
      };
    });
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(p2Simples);
  
    /** ==============================
     *  3. MÚSICAS ABAIXO DA MÉDIA DO ARTISTA
     *      3 etapas:
     *          1) Agrupa músicas por artista
     *          2) Calcula a média de cada artista
     *          3) Filtra músicas abaixo dessa média
     *  ==============================
     */

    console.log("\n==============================");
    console.log("CONSULTA 3 - MUSICAS ABAIXO DA MEDIA DO ARTISTA");
    console.log("==============================");
  
    const all = await musicasAbaixoDaMedia();
  
    console.log("\n--- JSON ANINHADO ---");
    console.log(JSON.stringify(all, null, 2));
  
    // Cálculo da média por artista
    const grouped = new Map<number, number[]>();
  
    all.forEach((m) => {
      // Se ainda não existe um grupo para o artista
      if (!grouped.has(m.artista.id)) {

        // Cria um array vazio
        grouped.set(m.artista.id, []);
      }

      // Adiciona a duração da música ao artista
      grouped.get(m.artista.id)!.push(m.duracao_segundos);

      // map: artista_id -> lista de durações (1 -> [354, 160])
    });
  
    const medias = new Map<number, number>();
  
    grouped.forEach((values, key) => {

      // Soma todas as durações do artista
      const avg =
        values.reduce((a, b) => a + b, 0) / values.length;
  
      // Guarda a média calculada
      medias.set(key, avg);
    });
  
    const p3Simples = all
      .filter((m) => {

        // Busca a média do artista da música atual
        const media = medias.get(m.artista.id)!;

        // Retorna apenas músicas abaixo da média
        return m.duracao_segundos < media;
      })
      .map((m) => ({
        musica: m.titulo,
        artista: m.artista.nome,
        duracao: m.duracao_segundos
      }));
  
    console.log("\n--- JSON SIMPLES ---");
    console.log(p3Simples);
  }
  
  main().catch(console.error);