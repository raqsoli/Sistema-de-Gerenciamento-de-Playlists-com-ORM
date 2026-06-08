import { prisma } from "../prismaClient";

// CREATE
export async function criarMusica(
  titulo: string,
  duracao_segundos: number,
  artista_id: number
) {
  return prisma.musica.create({
    data: {
      titulo,
      duracao_segundos,
      artista_id
    }
  });
}

// READ ALL
export async function listarMusicas() {
  return prisma.musica.findMany();
}

// READ BY ID
export async function buscarMusicaPorId(id: number) {
  return prisma.musica.findUnique({
    where: { id }
  });
}

// UPDATE
export async function atualizarMusica(
  id: number,
  dados: { titulo?: string; duracao_segundos?: number }
) {
  return prisma.musica.update({
    where: { id },
    data: dados
  });
}

// DELETE
export async function deletarMusica(id: number) {
  return prisma.musica.delete({
    where: { id }
  });
}