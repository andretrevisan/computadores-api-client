"use client";

import { useEffect, useState } from "react";
import { Computador, ComputadorInput } from "@/types/computador";
import { computadorService } from "@/services/computadorService";
import { Laptop, CircleAlert, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

function mensagemErroCarregamento(error: unknown) {
  console.error("Erro ao carregar computadores:", error);
  return error instanceof Error && error.message.includes("10 segundos")
    ? error.message
    : "Não foi possível carregar os computadores. Verifique sua conexão e tente novamente.";
}

export function CarrosManager() {
  const [computadores, setComputadores] = useState<Computador[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [erroSalvar, setErroSalvar] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [computadorEditando, setComputadorEditando] = useState<Computador | null>(null);
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");

  async function carregarComputadores() {
    try {
      setLoading(true);
      setErro(null);
      const dados = await computadorService.listar();
      setComputadores(dados);
    } catch (error) {
      setErro(mensagemErroCarregamento(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    computadorService
      .listar()
      .then((dados) => {
        if (active) setComputadores(dados);
      })
      .catch((error: unknown) => {
        if (active) setErro(mensagemErroCarregamento(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function abrirModalNovo() {
    setComputadorEditando(null);
    setMarca("");
    setModelo("");
    setErroSalvar(null);
    setModalOpen(true);
  }

  function abrirModalEditar(computador: Computador) {
    setComputadorEditando(computador);
    setMarca(computador.marca);
    setModelo(computador.modelo);
    setErroSalvar(null);
    setModalOpen(true);
  }

  async function handleSalvar(e: React.FormEvent) {
    e.preventDefault();
    if (!marca.trim() || !modelo.trim()) return;

    const payload: ComputadorInput = { marca: marca.trim(), modelo: modelo.trim() };

    try {
      setSubmitting(true);
      setErroSalvar(null);
      if (computadorEditando) {
        const atualizado = await computadorService.atualizar(computadorEditando.id, payload);
        setComputadores((prev) =>
          prev.map((computador) =>
            String(computador.id) === String(atualizado.id) ? atualizado : computador
          )
        );
      } else {
        const criado = await computadorService.criar(payload);
        setComputadores((prev) => [...prev, criado]);
      }
      setModalOpen(false);
    } catch (error) {
      console.error("Erro ao salvar computador:", error);
      setErroSalvar(
        error instanceof Error
          ? error.message
          : "Não foi possível salvar o computador. Tente novamente."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleExcluir(id: Computador["id"]) {
    if (!confirm("Deseja realmente excluir este computador?")) return;

    try {
      await computadorService.excluir(id);
      setComputadores((prev) => prev.filter((computador) => computador.id !== id));
    } catch (error) {
      console.error("Erro ao excluir computador:", error);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-stone-100 via-amber-50/40 to-amber-100/30 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest-800">
              <Laptop className="size-4 text-forest-600" aria-hidden="true" />
              Painel de Computadores
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Gerenciamento de Computadores
            </h1>
            <p className="mt-2 text-sm leading-6 text-stone-600 sm:text-base">
              Atividade Final - DesenvolvimentoWeb Front-End (WFE402-4SI).
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={carregarComputadores}
              disabled={loading}
              className="h-10 rounded-xl border-stone-300 bg-white px-4 text-stone-700 shadow-sm hover:border-forest-300 hover:bg-forest-50/60 hover:text-forest-800"
            >
              <RefreshCw
                className={loading ? "animate-spin text-red-700" : "text-stone-600"}
                aria-hidden="true"
              />
              Atualizar
            </Button>
            <Button
              onClick={abrirModalNovo}
              className="h-10 rounded-xl bg-forest-600 px-4 text-black shadow-sm hover:bg-stone-100"
            >
              <Plus aria-hidden="true" />
              Novo computador
            </Button>
          </div>
        </header>

        <Card className="overflow-hidden rounded-2xl border-stone-200/90 bg-white shadow-xl shadow-forest-950/5">
          <CardHeader className="flex flex-row items-center justify-between border-b border-stone-100 bg-gradient-to-r from-stone-50/90 to-amber-50/40 px-6 py-5">
            <div className="space-y-1">
              <CardTitle className="text-lg font-semibold text-stone-900">
                Computadores cadastrados
              </CardTitle>
              <CardDescription className="text-stone-500">
                Lista de computadores retornada pela API (MockAPI).
              </CardDescription>
            </div>
            <span className="rounded-full border border-forest-200/80 bg-forest-100/80 px-3 py-1 text-sm font-semibold tabular-nums text-forest-800">
              {computadores.length}
            </span>
          </CardHeader>

          <CardContent className="p-0">
            {loading ? (
              <div className="flex min-h-56 items-center justify-center gap-3 text-sm text-stone-600">
                <RefreshCw className="size-5 animate-spin text-forest-600" aria-hidden="true" />
                Carregando computadores...
              </div>
            ) : erro ? (
              <div className="flex min-h-56 flex-col items-center justify-center gap-4 px-6 text-center">
                <CircleAlert className="size-8 text-red-600" aria-hidden="true" />
                <p role="alert" className="max-w-md text-sm font-medium text-red-700">
                  {erro}
                </p>
                <Button
                  variant="outline"
                  onClick={carregarComputadores}
                  className="rounded-xl border-stone-300 hover:border-forest-300 hover:bg-forest-50/60"
                >
                  <RefreshCw aria-hidden="true" />
                  Tentar novamente
                </Button>
              </div>
            ) : computadores.length === 0 ? (
              <div className="flex min-h-56 flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="rounded-2xl bg-forest-50 p-4 text-forest-600">
                  <Laptop className="size-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-stone-900">Nenhum computador cadastrado</p>
                  <p className="mt-1 text-sm text-stone-500">
                    Comece adicionando o primeiro computador.
                  </p>
                </div>
                <Button
                  onClick={abrirModalNovo}
                  className="mt-2 rounded-xl bg-forest-600 text-white hover:bg-forest-700"
                >
                  <Plus aria-hidden="true" />
                  Cadastrar computador
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader className="bg-stone-50/90">
                  <TableRow className="border-stone-200/80 hover:bg-transparent">
                    <TableHead className="h-12 w-24 px-6 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      ID
                    </TableHead>
                    <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Marca
                    </TableHead>
                    <TableHead className="h-12 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Modelo
                    </TableHead>
                    <TableHead className="h-12 px-6 text-right text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Ações
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {computadores.map((computador) => (
                    <TableRow
                      key={computador.id}
                      className="group border-stone-100 transition-colors hover:bg-forest-50/45"
                    >
                      <TableCell className="px-6 py-4">
                        <span className="rounded-md border border-stone-200/80 bg-stone-100 px-2 py-1 font-mono text-xs text-stone-600">
                          #{computador.id}
                        </span>
                      </TableCell>
                      <TableCell className="py-4 font-semibold text-stone-900">
                        {computador.marca}
                      </TableCell>
                      <TableCell className="py-4 text-stone-600">
                        {computador.modelo}
                      </TableCell>
                      <TableCell className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => abrirModalEditar(computador)}
                            className="rounded-lg border-stone-200 text-stone-700 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
                          >
                            <Pencil aria-hidden="true" />
                            Editar
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleExcluir(computador.id)}
                            className="rounded-lg border-red-200 bg-red-50/70 text-red-700 hover:border-red-300 hover:bg-red-100 hover:text-red-800"
                          >
                            <Trash2 aria-hidden="true" />
                            Excluir
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="rounded-2xl border-stone-200 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-stone-900">
              {computadorEditando
                ? `Editar Computador #${computadorEditando.id}`
                : "Cadastrar Novo Computador"}
            </DialogTitle>
          </DialogHeader>

          {erroSalvar && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {erroSalvar}
            </p>
          )}

          <form onSubmit={handleSalvar} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="marca" className="text-stone-700">
                Marca
              </Label>
              <Input
                id="marca"
                placeholder="Ex: Dell"
                value={marca}
                onChange={(e) => setMarca(e.target.value)}
                className="focus-visible:border-forest-500 focus-visible:ring-forest-500/20"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="modelo" className="text-stone-700">
                Modelo
              </Label>
              <Input
                id="modelo"
                placeholder="Ex: Inspiron 15"
                value={modelo}
                onChange={(e) => setModelo(e.target.value)}
                className="focus-visible:border-forest-500 focus-visible:ring-forest-500/20"
                required
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalOpen(false)}
                disabled={submitting}
                className="border-stone-300 text-stone-700 hover:bg-stone-100"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-forest-600 text-black hover:bg-stone-100"
              >
                {submitting ? "Salvando..." : "Salvar"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}