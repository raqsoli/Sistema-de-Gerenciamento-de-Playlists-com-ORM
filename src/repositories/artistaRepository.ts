import { prisma } from "../prismaClient";

export async function criarArtista(nome: string, nacionalidade?: string) {
    return prisma.artista.create({
      data: {
        nome,
        nacionalidade: nacionalidade ?? null
      }
    });
  }

export async function listarArtistas() {
  return prisma.artista.findMany();
}

export async function buscarArtistaPorId(id: number) {
  return prisma.artista.findUnique({
    where: { id }
  });
}

export async function atualizarArtista(
  id: number,
  data: { nome?: string; nacionalidade?: string }
) {
  return prisma.artista.update({
    where: { id },
    data
  });
}

export async function deletarArtista(id: number) {
  return prisma.artista.delete({
    where: { id }
  });
}