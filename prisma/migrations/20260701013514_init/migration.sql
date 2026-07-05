-- CreateTable
CREATE TABLE "Doenca" (
    "id" TEXT NOT NULL,
    "cid" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "nomeNormalizado" TEXT NOT NULL,
    "especialidade" TEXT,
    "descricao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Doenca_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FaseClinica" (
    "id" TEXT NOT NULL,
    "doencaId" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "ordem" INTEGER,
    "ativo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "FaseClinica_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemMedico" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "nomeNormalizado" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "categoria" TEXT,
    "descricao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "ItemMedico_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CbhpmCodigo" (
    "id" TEXT NOT NULL,
    "itemMedicoId" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "versao" TEXT,
    "observacao" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "CbhpmCodigo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Protocolo" (
    "id" TEXT NOT NULL,
    "doencaId" TEXT NOT NULL,
    "faseClinicaId" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "objetivo" TEXT,
    "periodicidade" TEXT,
    "status" TEXT NOT NULL DEFAULT 'publicado',
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Protocolo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProtocoloItem" (
    "id" TEXT NOT NULL,
    "protocoloId" TEXT NOT NULL,
    "itemMedicoId" TEXT NOT NULL,
    "cbhpmCodigoId" TEXT,
    "obrigatorio" BOOLEAN NOT NULL DEFAULT true,
    "frequencia" TEXT,
    "quantidade" INTEGER NOT NULL DEFAULT 1,
    "grupo" TEXT,
    "justificativaPadrao" TEXT,
    "observacao" TEXT,
    "ordem" INTEGER,

    CONSTRAINT "ProtocoloItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Solicitacao" (
    "id" TEXT NOT NULL,
    "nomePaciente" TEXT NOT NULL,
    "nomeMedico" TEXT NOT NULL,
    "crmMedico" TEXT,
    "convenio" TEXT,
    "doencaId" TEXT NOT NULL,
    "faseClinicaId" TEXT NOT NULL,
    "protocoloId" TEXT,
    "cid" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'rascunho',
    "observacaoClinica" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Solicitacao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SolicitacaoItem" (
    "id" TEXT NOT NULL,
    "solicitacaoId" TEXT NOT NULL,
    "itemMedicoId" TEXT NOT NULL,
    "cbhpmCodigoId" TEXT,
    "nomeExame" TEXT NOT NULL,
    "codigoCbhpm" TEXT,
    "quantidade" INTEGER NOT NULL DEFAULT 1,
    "justificativa" TEXT,
    "obrigatorio" BOOLEAN NOT NULL DEFAULT false,
    "selecionado" BOOLEAN NOT NULL DEFAULT true,
    "origem" TEXT NOT NULL DEFAULT 'protocolo',

    CONSTRAINT "SolicitacaoItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Relatorio" (
    "id" TEXT NOT NULL,
    "solicitacaoId" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "titulo" TEXT,
    "texto" TEXT NOT NULL,
    "justificativaGeral" TEXT,
    "geradoPorIa" BOOLEAN NOT NULL DEFAULT false,
    "editadoPeloMedico" BOOLEAN NOT NULL DEFAULT false,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Relatorio_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IaLog" (
    "id" TEXT NOT NULL,
    "solicitacaoId" TEXT,
    "tipoAcao" TEXT NOT NULL,
    "entradaJson" JSONB,
    "saidaJson" JSONB,
    "modelo" TEXT,
    "aprovadoPeloMedico" BOOLEAN NOT NULL DEFAULT false,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "IaLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Doenca_cid_idx" ON "Doenca"("cid");

-- CreateIndex
CREATE INDEX "Doenca_nomeNormalizado_idx" ON "Doenca"("nomeNormalizado");

-- CreateIndex
CREATE INDEX "ItemMedico_nomeNormalizado_idx" ON "ItemMedico"("nomeNormalizado");

-- CreateIndex
CREATE INDEX "CbhpmCodigo_codigo_idx" ON "CbhpmCodigo"("codigo");

-- AddForeignKey
ALTER TABLE "FaseClinica" ADD CONSTRAINT "FaseClinica_doencaId_fkey" FOREIGN KEY ("doencaId") REFERENCES "Doenca"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CbhpmCodigo" ADD CONSTRAINT "CbhpmCodigo_itemMedicoId_fkey" FOREIGN KEY ("itemMedicoId") REFERENCES "ItemMedico"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Protocolo" ADD CONSTRAINT "Protocolo_doencaId_fkey" FOREIGN KEY ("doencaId") REFERENCES "Doenca"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Protocolo" ADD CONSTRAINT "Protocolo_faseClinicaId_fkey" FOREIGN KEY ("faseClinicaId") REFERENCES "FaseClinica"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProtocoloItem" ADD CONSTRAINT "ProtocoloItem_protocoloId_fkey" FOREIGN KEY ("protocoloId") REFERENCES "Protocolo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProtocoloItem" ADD CONSTRAINT "ProtocoloItem_itemMedicoId_fkey" FOREIGN KEY ("itemMedicoId") REFERENCES "ItemMedico"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProtocoloItem" ADD CONSTRAINT "ProtocoloItem_cbhpmCodigoId_fkey" FOREIGN KEY ("cbhpmCodigoId") REFERENCES "CbhpmCodigo"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Solicitacao" ADD CONSTRAINT "Solicitacao_doencaId_fkey" FOREIGN KEY ("doencaId") REFERENCES "Doenca"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Solicitacao" ADD CONSTRAINT "Solicitacao_faseClinicaId_fkey" FOREIGN KEY ("faseClinicaId") REFERENCES "FaseClinica"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Solicitacao" ADD CONSTRAINT "Solicitacao_protocoloId_fkey" FOREIGN KEY ("protocoloId") REFERENCES "Protocolo"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SolicitacaoItem" ADD CONSTRAINT "SolicitacaoItem_solicitacaoId_fkey" FOREIGN KEY ("solicitacaoId") REFERENCES "Solicitacao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SolicitacaoItem" ADD CONSTRAINT "SolicitacaoItem_itemMedicoId_fkey" FOREIGN KEY ("itemMedicoId") REFERENCES "ItemMedico"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SolicitacaoItem" ADD CONSTRAINT "SolicitacaoItem_cbhpmCodigoId_fkey" FOREIGN KEY ("cbhpmCodigoId") REFERENCES "CbhpmCodigo"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Relatorio" ADD CONSTRAINT "Relatorio_solicitacaoId_fkey" FOREIGN KEY ("solicitacaoId") REFERENCES "Solicitacao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IaLog" ADD CONSTRAINT "IaLog_solicitacaoId_fkey" FOREIGN KEY ("solicitacaoId") REFERENCES "Solicitacao"("id") ON DELETE SET NULL ON UPDATE CASCADE;
