// CRUD ARTISTA + MUSICA (teste separado)

import {
  criarArtista,      // função do repository responsável por inserir um novo artista no banco (CREATE)
  listarArtistas,    // função que busca todos os artistas cadastrados (READ - findMany)
  atualizarArtista,  // função que atualiza dados de um artista específico (UPDATE)
  deletarArtista     // função que remove um artista pelo ID (DELETE)
} from "./repositories/artistaRepository";

import {
  criarMusica,       // função que insere uma nova música no banco (CREATE)
  listarMusicas,     // função que lista todas as músicas (READ)
  atualizarMusica,   // função que atualiza os dados de uma música (UPDATE)
  deletarMusica      // função que remove uma música do banco (DELETE)
} from "./repositories/musicaRepository";

async function main() {
  console.log("=== ARTISTAS ===");

  // CREATE: cria um novo artista no banco de dados
  const novoArtista = await criarArtista("Restart", "Brasil");
  console.log("Criado:", novoArtista);

  // READ: busca todos os artistas cadastrados
  const artistas = await listarArtistas();
  console.log("Lista:", artistas);

  // UPDATE: atualiza o nome do artista criado anteriormente
  const atualizado = await atualizarArtista(novoArtista.id, {
    nome: "Banda Atualizada"
  });
  console.log("Atualizado:", atualizado);

  // DELETE: remove o artista criado anteriormente pelo ID
  await deletarArtista(novoArtista.id);
  console.log("Artista deletado");

  console.log("\n=== MUSICAS ===");

  // CREATE: cria uma nova música associada ao artista de ID 1
  const novaMusica = await criarMusica(
    "Musica Teste",
    200,
    1
  );
  console.log("Criada:", novaMusica);

  // READ: lista todas as músicas do banco
  const musicas = await listarMusicas();
  console.log("Lista:", musicas);

  // UPDATE: atualiza o título da música criada
  const musicaAtualizada = await atualizarMusica(novaMusica.id, {
    titulo: "Musica Atualizada"
  });
  console.log("Atualizada:", musicaAtualizada);

  // DELETE: remove a música pelo ID
  await deletarMusica(novaMusica.id);
  console.log("Musica deletada");
}

main().catch(console.error); 
