import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";

  const termo = normalizar(q);

  const doencas = await prisma.doenca.findMany({
    where: {
      ativo: true,
      OR: [
        { cid: { contains: q, mode: "insensitive" } },
        { nome: { contains: q, mode: "insensitive" } },
        { nomeNormalizado: { contains: termo, mode: "insensitive" } },
      ],
    },
    include: {
      fasesClinicas: {
        where: { ativo: true },
        orderBy: { ordem: "asc" },
      },
    },
    take: 10,
  });

  return NextResponse.json(doencas);
}