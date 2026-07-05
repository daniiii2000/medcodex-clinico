"use client";

import { useState } from "react";

const fases = [
  "Diagnóstico inicial",
  "Estadiamento",
  "Acompanhamento anual",
  "Suspeita de recaída/progressão",
];

const exames = [
  {
    nome: "Hemograma completo",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    obrigatorio: true,
  },
  {
    nome: "Creatinina",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    obrigatorio: true,
  },
  {
    nome: "Cálcio sérico",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    obrigatorio: true,
  },
  {
    nome: "Eletroforese de proteínas séricas",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    obrigatorio: true,
  },
  {
    nome: "Imunofixação sérica",
    grupo: "Sangue",
    cbhpm: "PENDENTE_VALIDACAO",
    obrigatorio: true,
  },
  {
    nome: "Mielograma",
    grupo: "Medula",
    cbhpm: "4.03.04.89-2",
    obrigatorio: true,
  },
  {
    nome: "Coleta de biópsia de medula óssea por agulha",
    grupo: "Medula",
    cbhpm: "4.04.03.06-8",
    obrigatorio: true,
  },
  {
    nome: "FISH em metáfase ou núcleo interfásico, por sonda",
    grupo: "Citogenética",
    cbhpm: "4.05.01.15-9",
    obrigatorio: true,
  },
  {
    nome: "PET-CT",
    grupo: "Imagem",
    cbhpm: "PENDENTE_VALIDACAO",
    obrigatorio: false,
  },
];

export default function NovaSolicitacaoPage() {
  const [faseSelecionada, setFaseSelecionada] = useState("Diagnóstico inicial");
  const [relatorio, setRelatorio] = useState("");

  function gerarRelatorioDemo() {
    setRelatorio(
      `Paciente em investigação/seguimento para mieloma múltiplo, CID C90.0, necessitando de avaliação laboratorial, medular, citogenética e por imagem conforme fase clínica selecionada.

Solicito os exames descritos para avaliação de anemia, função renal, cálcio sérico, presença de proteína monoclonal, infiltração medular, estratificação citogenética e investigação de lesões ósseas ou doença ativa.

Os exames são necessários para confirmação diagnóstica, acompanhamento evolutivo, avaliação prognóstica e definição de conduta terapêutica.`
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-slate-200 bg-white p-6 lg:block">
          <div className="mb-10">
            <h1 className="text-xl font-bold tracking-tight text-blue-700">
              MedCodex Clínico
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Protocolos, CBHPM e IA
            </p>
          </div>

          <nav className="space-y-2 text-sm">
            {[
              "Dashboard",
              "Nova Solicitação",
              "CID / Doenças",
              "Protocolos",
              "Relatórios",
              "SADT",
              "CBHPM",
              "Configurações",
            ].map((item) => (
              <button
                key={item}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${
                  item === "Nova Solicitação"
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        <section className="flex-1">
          <header className="border-b border-slate-200 bg-white px-6 py-5">
            <div className="mx-auto flex max-w-7xl items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Nova Solicitação por CID</h2>
                <p className="text-sm text-slate-500">
                  CID → fase clínica → exames → relatório → SADT
                </p>
              </div>

              <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                Dr. Usuário
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-6 p-6">
            <section className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
                  Etapa 1
                </p>
                <h3 className="text-lg font-semibold">Buscar CID ou doença</h3>
                <p className="mb-5 text-sm text-slate-500">
                  Digite o CID, nome da doença ou termo clínico relacionado.
                </p>

                <div className="flex gap-3">
                  <input
                    defaultValue="C90.0"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    placeholder="Ex: C90.0, mieloma múltiplo..."
                  />
                  <button className="rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800">
                    Buscar
                  </button>
                </div>

                <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-blue-800">
                        C90.0 — Mieloma múltiplo
                      </p>
                      <p className="mt-1 text-sm text-blue-700">
                        Hematologia / Clínica Médica
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700">
                      CID encontrado
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Resumo
                </p>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-slate-500">CID</p>
                    <p className="font-semibold">C90.0</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Doença</p>
                    <p className="font-semibold">Mieloma múltiplo</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Fase</p>
                    <p className="font-semibold">{faseSelecionada}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Exames selecionados</p>
                    <p className="font-semibold">{exames.length}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
                Etapa 2
              </p>
              <h3 className="text-lg font-semibold">Selecionar fase clínica</h3>

              <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {fases.map((fase) => (
                  <button
                    key={fase}
                    onClick={() => setFaseSelecionada(fase)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      faseSelecionada === fase
                        ? "border-blue-600 bg-blue-50 text-blue-800"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-sm font-semibold">{fase}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Carregar protocolo
                    </p>
                  </button>
                ))}
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
                      Etapa 3
                    </p>
                    <h3 className="text-lg font-semibold">
                      Exames e procedimentos sugeridos
                    </h3>
                  </div>
                  <button className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">
                    Adicionar item
                  </button>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Item</th>
                        <th className="px-4 py-3">Grupo</th>
                        <th className="px-4 py-3">CBHPM</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {exames.map((exame) => (
                        <tr key={exame.nome} className="hover:bg-slate-50">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="h-4 w-4 rounded border-slate-300"
                              />
                              <span className="font-medium">{exame.nome}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-slate-600">
                            {exame.grupo}
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                exame.cbhpm === "PENDENTE_VALIDACAO"
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-green-50 text-green-700"
                              }`}
                            >
                              {exame.cbhpm}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            {exame.obrigatorio ? (
                              <span className="text-xs font-semibold text-blue-700">
                                Obrigatório
                              </span>
                            ) : (
                              <span className="text-xs font-semibold text-slate-500">
                                Opcional
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <button
                  onClick={gerarRelatorioDemo}
                  className="mt-6 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Gerar relatório com IA
                </button>
              </div>

              <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-purple-700">
                  Painel IA
                </p>
                <h3 className="text-lg font-semibold">Revisão inteligente</h3>

                <div className="mt-5 space-y-3 text-sm">
                  <div className="rounded-xl bg-green-50 p-4 text-green-800">
                    Solicitação coerente com o CID C90.0.
                  </div>
                  <div className="rounded-xl bg-amber-50 p-4 text-amber-800">
                    Alguns códigos CBHPM ainda estão pendentes de validação.
                  </div>
                  <div className="rounded-xl bg-blue-50 p-4 text-blue-800">
                    PET-CT está marcado como opcional e deve depender da
                    indicação clínica.
                  </div>
                </div>
              </aside>
            </section>

            {relatorio && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
                      Etapa 4
                    </p>
                    <h3 className="text-lg font-semibold">
                      Relatório médico gerado
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    <button className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">
                      Copiar
                    </button>
                    <button className="rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">
                      Salvar
                    </button>
                  </div>
                </div>

                <textarea
                  value={relatorio}
                  onChange={(e) => setRelatorio(e.target.value)}
                  className="min-h-72 w-full rounded-2xl border border-slate-300 p-5 text-sm leading-relaxed outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <p className="mt-3 text-xs text-slate-500">
                  O relatório deve ser revisado e aprovado pelo médico antes de
                  ser emitido.
                </p>
              </section>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}