import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/estoque")({
  component: EstoquePage,
});

type Lote = {
  dataValidade: string;
  quantidade: number;
};

type Produto = {
  id: number;
  nome: string;
  lotes: Lote[];
};

function EstoquePage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [mostrarForm, setMostrarForm] = useState(false);

  // Formulário
  const [nomeProduto, setNomeProduto] = useState("");
  const [lotesTemp, setLotesTemp] = useState<Lote[]>([
    { dataValidade: "", quantidade: 0 },
  ]);

  const getStatus = (dataValidade: string) => {
    if (!dataValidade) return { texto: "-", cor: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30" };

    const hoje = new Date();
    const validade = new Date(dataValidade);
    const diffDias = Math.ceil((validade.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDias < 0) return { texto: "Vencido", cor: "bg-rose-500/15 text-rose-400 border-rose-500/30" };
    if (diffDias <= 3) return { texto: "Vence em breve", cor: "bg-amber-500/15 text-amber-400 border-amber-500/30" };
    if (diffDias <= 7) return { texto: "Atenção", cor: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30" };
    return { texto: "Dentro do prazo", cor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" };
  };

  const formatarData = (data: string) => {
    if (!data) return "-";
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
  };

  const adicionarLoteTemp = () => {
    setLotesTemp([...lotesTemp, { dataValidade: "", quantidade: 0 }]);
  };

  const removerLoteTemp = (index: number) => {
    if (lotesTemp.length === 1) return;
    setLotesTemp(lotesTemp.filter((_, i) => i !== index));
  };

  const atualizarLoteTemp = (index: number, campo: keyof Lote, valor: string | number) => {
    const novos = [...lotesTemp];
    novos[index] = { ...novos[index], [campo]: valor };
    setLotesTemp(novos);
  };

  const salvarProduto = () => {
    if (!nomeProduto.trim()) return;

    const lotesValidos = lotesTemp.filter(
      (l) => l.dataValidade && l.quantidade > 0
    );

    if (lotesValidos.length === 0) return;

    const novoProduto: Produto = {
      id: Date.now(),
      nome: nomeProduto.trim(),
      lotes: lotesValidos,
    };

    setProdutos([novoProduto, ...produtos]);
    setNomeProduto("");
    setLotesTemp([{ dataValidade: "", quantidade: 0 }]);
    setMostrarForm(false);
  };

  const excluirProduto = (id: number) => {
    setProdutos(produtos.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-zinc-900 border-r border-zinc-800 p-6">
        <div className="text-xl font-bold mb-10 tracking-tight">
          Mercado<span className="text-emerald-400">Pro</span>
        </div>

        <nav className="space-y-1">
          {["Dashboard", "Estoque", "Entradas", "Saídas", "Validades", "Relatórios"].map((item) => (
            <a
              key={item}
              href="#"
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                item === "Estoque"
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
      </aside>

      {/* Conteúdo principal */}
      <main className="ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold">Controle de Estoque</h1>
            <p className="text-zinc-400 text-sm mt-1">Acompanhe validades e quantidades por lote</p>
          </div>
          <button
            onClick={() => setMostrarForm(true)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition"
          >
            + Adicionar produto
          </button>
        </div>

        {/* Formulário de cadastro */}
        {mostrarForm && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-medium mb-4">Novo Produto</h2>

            <div className="mb-4">
              <label className="block text-sm text-zinc-400 mb-1">Nome do produto</label>
              <input
                type="text"
                value={nomeProduto}
                onChange={(e) => setNomeProduto(e.target.value)}
                placeholder="Ex: Leite Integral 1L"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-3 mb-4">
              <p className="text-sm text-zinc-400">Lotes / Datas de validade</p>

              {lotesTemp.map((lote, index) => (
                <div key={index} className="flex gap-3 items-center">
                  <input
                    type="date"
                    value={lote.dataValidade}
                    onChange={(e) => atualizarLoteTemp(index, "dataValidade", e.target.value)}
                    className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <input
                    type="number"
                    min="1"
                    value={lote.quantidade || ""}
                    onChange={(e) => atualizarLoteTemp(index, "quantidade", Number(e.target.value))}
                    placeholder="Qtd"
                    className="w-28 bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={() => removerLoteTemp(index)}
                    className="text-rose-400 hover:text-rose-300 text-sm px-2"
                  >
                    Remover
                  </button>
                </div>
              ))}

              <button
                onClick={adicionarLoteTemp}
                className="text-sm text-emerald-400 hover:text-emerald-300"
              >
                + Adicionar outra data de validade
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={salvarProduto}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition"
              >
                Salvar produto
              </button>
              <button
                onClick={() => {
                  setMostrarForm(false);
                  setNomeProduto("");
                  setLotesTemp([{ dataValidade: "", quantidade: 0 }]);
                }}
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-5 py-2.5 rounded-lg text-sm font-medium transition"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Tabela */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400">
                <th className="text-left font-medium px-6 py-4">Produto</th>
                <th className="text-left font-medium px-6 py-4">Data de Validade</th>
                <th className="text-left font-medium px-6 py-4">Quantidade</th>
                <th className="text-left font-medium px-6 py-4">Status</th>
                <th className="text-right font-medium px-6 py-4">Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-zinc-500">
                    Nenhum produto cadastrado ainda
                  </td>
                </tr>
              ) : (
                produtos.map((produto) =>
                  produto.lotes.map((lote, index) => {
                    const status = getStatus(lote.dataValidade);
                    return (
                      <tr
                        key={`${produto.id}-${index}`}
                        className="border-b border-zinc-800/60 hover:bg-zinc-800/40 transition"
                      >
                        <td className="px-6 py-4 font-medium">
                          {index === 0 ? (
                            <>
                              {produto.nome}
                              {produto.lotes.length > 1 && (
                                <span className="ml-2 text-xs text-zinc-500">
                                  ({produto.lotes.length} lotes)
                                </span>
                              )}
                            </>
                          ) : null}
                        </td>
                        <td className="px-6 py-4">{formatarData(lote.dataValidade)}</td>
                        <td className="px-6 py-4">{lote.quantidade}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${status.cor}`}
                          >
                            {status.texto}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {index === 0 && (
                            <button
                              onClick={() => excluirProduto(produto.id)}
                              className="text-rose-400 hover:text-rose-300 text-sm"
                            >
                              Excluir
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}