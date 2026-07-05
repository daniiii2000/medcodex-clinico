import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const doencas = [
  {
    cid: "C90.0",
    nome: "Mieloma múltiplo",
    especialidade: "Hematologia / Clínica Médica",
    descricao:
      "Doença onco-hematológica caracterizada por proliferação clonal de plasmócitos.",
  },
];

const fases = [
  {
    cid: "C90.0",
    nome: "Diagnóstico inicial",
    descricao:
      "Investigação inicial para confirmação diagnóstica, avaliação de proteína monoclonal, medula óssea, função renal, cálcio e lesões ósseas.",
    ordem: 1,
  },
  {
    cid: "C90.0",
    nome: "Estadiamento",
    descricao:
      "Avaliação de extensão da doença, prognóstico, risco citogenético e complicações sistêmicas.",
    ordem: 2,
  },
  {
    cid: "C90.0",
    nome: "Acompanhamento anual",
    descricao:
      "Avaliação periódica anual de paciente com diagnóstico prévio de mieloma múltiplo.",
    ordem: 3,
  },
  {
    cid: "C90.0",
    nome: "Suspeita de recaída/progressão",
    descricao:
      "Reavaliação em paciente com suspeita clínica, laboratorial ou radiológica de progressão da doença.",
    ordem: 4,
  },
];

const itensMedicos = [
  {
    nome: "Hemograma completo",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Hemograma completo",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Creatinina",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Creatinina",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Ureia",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Ureia",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Cálcio sérico",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Cálcio sérico",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Albumina",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Albumina",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "LDH",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Desidrogenase lática / LDH",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Beta-2 microglobulina",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Beta-2 microglobulina",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Eletroforese de proteínas séricas",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Eletroforese de proteínas séricas",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Imunofixação sérica",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Imunofixação sérica",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Cadeias leves livres kappa/lambda",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Cadeias leves livres kappa/lambda",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Proteinúria de 24 horas",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Urina",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Proteinúria de 24 horas",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Imunofixação urinária",
    tipo: "exame_laboratorial",
    categoria: "Medicina Laboratorial",
    grupo: "Urina",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Imunofixação urinária",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Mielograma",
    tipo: "exame_laboratorial",
    categoria: "Hematologia Laboratorial",
    grupo: "Medula",
    cbhpm: "4.03.04.89-2",
    descricaoCbhpm: "Mielograma",
    observacao: "Código localizado no PDF CBHPM 2014.",
  },
  {
    nome: "Aspiração de medula óssea para mielograma",
    tipo: "procedimento_diagnostico",
    categoria: "Hematologia Laboratorial",
    grupo: "Medula",
    cbhpm: "4.03.04.48-5",
    descricaoCbhpm: "Medula óssea, aspiração para mielograma ou microbiológico",
    observacao: "Código localizado no PDF CBHPM 2014.",
  },
  {
    nome: "Coleta de biópsia de medula óssea por agulha",
    tipo: "procedimento_diagnostico",
    categoria: "Medicina Transfusional / Procedimentos",
    grupo: "Medula",
    cbhpm: "4.04.03.06-8",
    descricaoCbhpm: "Coleta de biópsia de medula óssea por agulha",
    observacao: "Código localizado no PDF CBHPM 2014.",
  },
  {
    nome: "Imunofenotipagem para doença residual mínima",
    tipo: "exame_laboratorial",
    categoria: "Hematologia Laboratorial",
    grupo: "Medula",
    cbhpm: "4.03.04.70-1",
    descricaoCbhpm: "Imunofenotipagem para doença residual mínima",
    observacao: "Código localizado no PDF CBHPM 2014.",
  },
  {
    nome: "FISH em metáfase ou núcleo interfásico, por sonda",
    tipo: "exame_genetico",
    categoria: "Genética",
    grupo: "Citogenética",
    cbhpm: "4.05.01.15-9",
    descricaoCbhpm: "Fish em metáfase ou núcleo interfásico, por sonda",
    observacao: "Código localizado no PDF CBHPM 2014.",
  },
  {
    nome: "Tomografia computadorizada de corpo inteiro baixa dose",
    tipo: "imagem",
    categoria: "Tomografia Computadorizada",
    grupo: "Imagem",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Tomografia computadorizada de corpo inteiro baixa dose",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "PET-CT",
    tipo: "imagem",
    categoria: "Medicina Nuclear / Imagem",
    grupo: "Imagem",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "PET-CT",
    observacao: "Código CBHPM a validar na base.",
  },
  {
    nome: "Ressonância magnética de coluna e pelve",
    tipo: "imagem",
    categoria: "Ressonância Magnética",
    grupo: "Imagem",
    cbhpm: "PENDENTE_VALIDACAO",
    descricaoCbhpm: "Ressonância magnética de coluna e pelve",
    observacao: "Código CBHPM a validar na base.",
  },
];

const protocolos = [
  {
    cid: "C90.0",
    fase: "Diagnóstico inicial",
    nome: "Mieloma múltiplo — diagnóstico inicial",
    objetivo:
      "Confirmar diagnóstico, avaliar proteína monoclonal, infiltração medular, função renal, cálcio e extensão da doença.",
    periodicidade: "único",
    itens: [
      {
        nome: "Hemograma completo",
        obrigatorio: true,
        justificativa:
          "Avaliação de anemia, leucopenia, plaquetopenia e repercussão hematológica da doença.",
        ordem: 1,
      },
      {
        nome: "Creatinina",
        obrigatorio: true,
        justificativa:
          "Avaliação da função renal, frequentemente comprometida no mieloma múltiplo.",
        ordem: 2,
      },
      {
        nome: "Ureia",
        obrigatorio: true,
        justificativa: "Complementação da avaliação da função renal.",
        ordem: 3,
      },
      {
        nome: "Cálcio sérico",
        obrigatorio: true,
        justificativa:
          "Pesquisa de hipercalcemia associada à atividade osteolítica da doença.",
        ordem: 4,
      },
      {
        nome: "Albumina",
        obrigatorio: true,
        justificativa:
          "Avaliação laboratorial geral e composição de critérios prognósticos.",
        ordem: 5,
      },
      {
        nome: "LDH",
        obrigatorio: true,
        justificativa:
          "Avaliação prognóstica e de atividade biológica da doença.",
        ordem: 6,
      },
      {
        nome: "Beta-2 microglobulina",
        obrigatorio: true,
        justificativa:
          "Marcador prognóstico utilizado no estadiamento do mieloma múltiplo.",
        ordem: 7,
      },
      {
        nome: "Eletroforese de proteínas séricas",
        obrigatorio: true,
        justificativa: "Pesquisa e quantificação de proteína monoclonal sérica.",
        ordem: 8,
      },
      {
        nome: "Imunofixação sérica",
        obrigatorio: true,
        justificativa:
          "Caracterização do componente monoclonal e definição do tipo de imunoglobulina.",
        ordem: 9,
      },
      {
        nome: "Cadeias leves livres kappa/lambda",
        obrigatorio: true,
        justificativa:
          "Avaliação de componente monoclonal de cadeia leve e relação kappa/lambda.",
        ordem: 10,
      },
      {
        nome: "Proteinúria de 24 horas",
        obrigatorio: true,
        justificativa:
          "Avaliação de proteinúria e possível eliminação urinária de componente monoclonal.",
        ordem: 11,
      },
      {
        nome: "Imunofixação urinária",
        obrigatorio: true,
        justificativa:
          "Pesquisa de proteína monoclonal urinária, incluindo cadeias leves.",
        ordem: 12,
      },
      {
        nome: "Aspiração de medula óssea para mielograma",
        obrigatorio: true,
        justificativa:
          "Avaliação de plasmocitose medular e confirmação diagnóstica.",
        ordem: 13,
      },
      {
        nome: "Mielograma",
        obrigatorio: true,
        justificativa:
          "Quantificação e avaliação morfológica de células plasmocitárias na medula óssea.",
        ordem: 14,
      },
      {
        nome: "Coleta de biópsia de medula óssea por agulha",
        obrigatorio: true,
        justificativa:
          "Avaliação histológica da infiltração medular por plasmócitos clonais.",
        ordem: 15,
      },
      {
        nome: "FISH em metáfase ou núcleo interfásico, por sonda",
        obrigatorio: true,
        justificativa:
          "Estratificação citogenética de risco e identificação de alterações prognósticas.",
        ordem: 16,
      },
      {
        nome: "Tomografia computadorizada de corpo inteiro baixa dose",
        obrigatorio: false,
        justificativa:
          "Pesquisa de lesões ósseas líticas associadas ao mieloma múltiplo.",
        ordem: 17,
      },
      {
        nome: "PET-CT",
        obrigatorio: false,
        justificativa:
          "Avaliação de doença metabolicamente ativa, lesões ósseas ou doença extramedular, conforme indicação clínica.",
        ordem: 18,
      },
    ],
  },
  {
    cid: "C90.0",
    fase: "Acompanhamento anual",
    nome: "Mieloma múltiplo — acompanhamento anual",
    objetivo:
      "Monitorar atividade da doença, resposta terapêutica, função renal, cálcio, anemia e componente monoclonal.",
    periodicidade: "anual",
    itens: [
      {
        nome: "Hemograma completo",
        obrigatorio: true,
        justificativa:
          "Avaliação de anemia, leucopenia, plaquetopenia e toxicidade hematológica.",
        ordem: 1,
      },
      {
        nome: "Creatinina",
        obrigatorio: true,
        justificativa:
          "Monitoramento da função renal em paciente com mieloma múltiplo.",
        ordem: 2,
      },
      {
        nome: "Ureia",
        obrigatorio: true,
        justificativa: "Complementação da avaliação da função renal.",
        ordem: 3,
      },
      {
        nome: "Cálcio sérico",
        obrigatorio: true,
        justificativa:
          "Pesquisa de hipercalcemia relacionada à atividade da doença.",
        ordem: 4,
      },
      {
        nome: "Albumina",
        obrigatorio: true,
        justificativa: "Avaliação laboratorial geral e acompanhamento clínico.",
        ordem: 5,
      },
      {
        nome: "LDH",
        obrigatorio: true,
        justificativa:
          "Monitoramento de atividade biológica e comportamento evolutivo da doença.",
        ordem: 6,
      },
      {
        nome: "Beta-2 microglobulina",
        obrigatorio: true,
        justificativa:
          "Acompanhamento prognóstico e avaliação evolutiva da doença.",
        ordem: 7,
      },
      {
        nome: "Eletroforese de proteínas séricas",
        obrigatorio: true,
        justificativa:
          "Monitoramento do pico monoclonal e avaliação de resposta ou progressão.",
        ordem: 8,
      },
      {
        nome: "Imunofixação sérica",
        obrigatorio: true,
        justificativa:
          "Avaliação da persistência ou reaparecimento de componente monoclonal.",
        ordem: 9,
      },
      {
        nome: "Cadeias leves livres kappa/lambda",
        obrigatorio: true,
        justificativa:
          "Monitoramento de componente monoclonal de cadeia leve e relação kappa/lambda.",
        ordem: 10,
      },
      {
        nome: "Proteinúria de 24 horas",
        obrigatorio: true,
        justificativa:
          "Avaliação de proteinúria e possível componente monoclonal urinário.",
        ordem: 11,
      },
      {
        nome: "Imunofixação urinária",
        obrigatorio: true,
        justificativa:
          "Pesquisa de proteína monoclonal urinária no seguimento da doença.",
        ordem: 12,
      },
      {
        nome: "PET-CT",
        obrigatorio: false,
        justificativa:
          "Indicado se houver suspeita de recaída, dor óssea, doença extramedular ou progressão.",
        ordem: 13,
      },
      {
        nome: "Ressonância magnética de coluna e pelve",
        obrigatorio: false,
        justificativa:
          "Avaliação de lesões focais, dor óssea ou suspeita de compressão medular, conforme indicação clínica.",
        ordem: 14,
      },
    ],
  },
];

async function getOrCreateDoenca(data: (typeof doencas)[number]) {
  const existing = await prisma.doenca.findFirst({
    where: { cid: data.cid },
  });

  if (existing) {
    return prisma.doenca.update({
      where: { id: existing.id },
      data: {
        nome: data.nome,
        nomeNormalizado: normalizar(data.nome),
        especialidade: data.especialidade,
        descricao: data.descricao,
        ativo: true,
      },
    });
  }

  return prisma.doenca.create({
    data: {
      cid: data.cid,
      nome: data.nome,
      nomeNormalizado: normalizar(data.nome),
      especialidade: data.especialidade,
      descricao: data.descricao,
      ativo: true,
    },
  });
}

async function getOrCreateFase(doencaId: string, data: (typeof fases)[number]) {
  const existing = await prisma.faseClinica.findFirst({
    where: {
      doencaId,
      nome: data.nome,
    },
  });

  if (existing) {
    return prisma.faseClinica.update({
      where: { id: existing.id },
      data: {
        descricao: data.descricao,
        ordem: data.ordem,
        ativo: true,
      },
    });
  }

  return prisma.faseClinica.create({
    data: {
      doencaId,
      nome: data.nome,
      descricao: data.descricao,
      ordem: data.ordem,
      ativo: true,
    },
  });
}

async function getOrCreateItemMedico(data: (typeof itensMedicos)[number]) {
  const nomeNormalizado = normalizar(data.nome);

  const existing = await prisma.itemMedico.findFirst({
    where: { nomeNormalizado },
  });

  if (existing) {
    return prisma.itemMedico.update({
      where: { id: existing.id },
      data: {
        nome: data.nome,
        tipo: data.tipo,
        categoria: data.categoria,
        descricao: data.descricaoCbhpm,
        ativo: true,
      },
    });
  }

  return prisma.itemMedico.create({
    data: {
      nome: data.nome,
      nomeNormalizado,
      tipo: data.tipo,
      categoria: data.categoria,
      descricao: data.descricaoCbhpm,
      ativo: true,
    },
  });
}

async function getOrCreateCbhpmCodigo(
  itemMedicoId: string,
  data: (typeof itensMedicos)[number]
) {
  const existing = await prisma.cbhpmCodigo.findFirst({
    where: {
      itemMedicoId,
      codigo: data.cbhpm,
    },
  });

  if (existing) {
    return prisma.cbhpmCodigo.update({
      where: { id: existing.id },
      data: {
        descricao: data.descricaoCbhpm,
        versao: "CBHPM 2014",
        observacao: data.observacao,
        ativo: true,
      },
    });
  }

  return prisma.cbhpmCodigo.create({
    data: {
      itemMedicoId,
      codigo: data.cbhpm,
      descricao: data.descricaoCbhpm,
      versao: "CBHPM 2014",
      observacao: data.observacao,
      ativo: true,
    },
  });
}

async function main() {
  console.log("Iniciando seed MedCodex Clínico...");

  for (const doencaData of doencas) {
    const doenca = await getOrCreateDoenca(doencaData);

    const fasesDaDoenca = fases.filter((fase) => fase.cid === doenca.cid);

    for (const faseData of fasesDaDoenca) {
      await getOrCreateFase(doenca.id, faseData);
    }
  }

  for (const itemData of itensMedicos) {
    const item = await getOrCreateItemMedico(itemData);
    await getOrCreateCbhpmCodigo(item.id, itemData);
  }

  for (const protocoloData of protocolos) {
    const doenca = await prisma.doenca.findFirst({
      where: { cid: protocoloData.cid },
    });

    if (!doenca) {
      throw new Error(`Doença não encontrada: ${protocoloData.cid}`);
    }

    const fase = await prisma.faseClinica.findFirst({
      where: {
        doencaId: doenca.id,
        nome: protocoloData.fase,
      },
    });

    if (!fase) {
      throw new Error(`Fase não encontrada: ${protocoloData.fase}`);
    }

    let protocolo = await prisma.protocolo.findFirst({
      where: {
        doencaId: doenca.id,
        faseClinicaId: fase.id,
        nome: protocoloData.nome,
      },
    });

    if (protocolo) {
      protocolo = await prisma.protocolo.update({
        where: { id: protocolo.id },
        data: {
          objetivo: protocoloData.objetivo,
          periodicidade: protocoloData.periodicidade,
          status: "publicado",
        },
      });

      await prisma.protocoloItem.deleteMany({
        where: { protocoloId: protocolo.id },
      });
    } else {
      protocolo = await prisma.protocolo.create({
        data: {
          doencaId: doenca.id,
          faseClinicaId: fase.id,
          nome: protocoloData.nome,
          objetivo: protocoloData.objetivo,
          periodicidade: protocoloData.periodicidade,
          status: "publicado",
        },
      });
    }

    for (const itemProtocolo of protocoloData.itens) {
      const item = await prisma.itemMedico.findFirst({
        where: {
          nomeNormalizado: normalizar(itemProtocolo.nome),
        },
      });

      if (!item) {
        throw new Error(`Item médico não encontrado: ${itemProtocolo.nome}`);
      }

      const cbhpm = await prisma.cbhpmCodigo.findFirst({
        where: {
          itemMedicoId: item.id,
        },
      });

      await prisma.protocoloItem.create({
        data: {
          protocoloId: protocolo.id,
          itemMedicoId: item.id,
          cbhpmCodigoId: cbhpm?.id,
          obrigatorio: itemProtocolo.obrigatorio,
          frequencia: protocoloData.periodicidade,
          quantidade: 1,
          grupo:
            itensMedicos.find((x) => normalizar(x.nome) === normalizar(item.nome))
              ?.grupo ?? null,
          justificativaPadrao: itemProtocolo.justificativa,
          ordem: itemProtocolo.ordem,
        },
      });
    }
  }

  console.log("Seed finalizado com sucesso.");
}

main()
  .catch((error) => {
    console.error("Erro no seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });