"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  CalendarClock,
  Check,
  X,
  Trash2,
  Eye,
  Download,
  Search,
  CalendarX,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion?: string | null;
  notes?: string | null;
  status: string;
  createdAt: string;
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  cancelled: "Cancelada",
};

const STATUS_CLASSES: Record<string, string> = {
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  confirmed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={cn("border font-medium", STATUS_CLASSES[status] ?? "")}
    >
      {STATUS_LABELS[status] ?? status}
    </Badge>
  );
}

export default function AdminReservations() {
  const { toast } = useToast();
  const [reservations, setReservations] = React.useState<Reservation[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [search, setSearch] = React.useState("");
  const [detail, setDetail] = React.useState<Reservation | null>(null);
  const [confirmDelete, setConfirmDelete] = React.useState<Reservation | null>(null);

  const fetchAll = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/reservations");
      const data = await res.json();
      setReservations(data?.data ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/reservations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      toast({ title: "Error", description: "No se pudo actualizar", variant: "destructive" });
      return;
    }
    toast({ title: `Reserva ${STATUS_LABELS[status].toLowerCase()}` });
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    setDetail(null);
  }

  async function deleteReservation(id: string) {
    const res = await fetch(`/api/admin/reservations/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast({ title: "Error", description: "No se pudo eliminar", variant: "destructive" });
      return;
    }
    toast({ title: "Reserva eliminada" });
    setReservations((prev) => prev.filter((r) => r.id !== id));
    setConfirmDelete(null);
  }

  function exportCSV() {
    const rows = [
      ["Nombre", "Email", "Teléfono", "Fecha", "Hora", "Comensales", "Ocasión", "Estado", "Notas"],
      ...filtered.map((r) => [
        r.name,
        r.email,
        r.phone,
        r.date,
        r.time,
        String(r.guests),
        r.occasion ?? "",
        STATUS_LABELS[r.status] ?? r.status,
        (r.notes ?? "").replace(/\n/g, " "),
      ]),
    ];
    const csv = rows
      .map((row) => row.map((c) => `"${(c ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reservas-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "CSV exportado" });
  }

  const filtered = reservations
    .filter((r) => (statusFilter === "all" ? true : r.status === statusFilter))
    .filter((r) =>
      search.trim()
        ? (r.name + r.email + r.phone).toLowerCase().includes(search.toLowerCase())
        : true
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-2">
            Gestión · Reservas
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-cream tracking-wide">
            Reservas
          </h1>
        </div>
        <Button
          onClick={exportCSV}
          variant="outline"
          className="border-gold/30 text-cream hover:bg-gold/5 hover:text-gold"
        >
          <Download className="size-4" />
          Exportar CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="bg-card/40 border border-gold/15 rounded-sm p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-[0.2em] text-cream/50">
              Buscar
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gold/50" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nombre, email o teléfono"
                className="pl-9 bg-background/60 border-gold/25 text-cream placeholder:text-cream/30"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-[0.2em] text-cream/50">
              Estado
            </Label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full bg-background/60 border-gold/25 text-cream">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="pending">Pendientes</SelectItem>
                <SelectItem value="confirmed">Confirmadas</SelectItem>
                <SelectItem value="cancelled">Canceladas</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <div className="text-xs text-cream/50 w-full text-right">
              <span className="text-cream font-medium">{filtered.length}</span> de{" "}
              {reservations.length} reservas
            </div>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="bg-card/40 border border-gold/15 rounded-sm">
        <div className="p-2 overflow-x-auto">
          {loading ? (
            <div className="space-y-2 p-4">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-12 rounded bg-gold/5 animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-cream/40 text-sm">
              <CalendarX className="size-10 mx-auto mb-3 opacity-50" />
              No hay reservas que coincidan.
            </div>
          ) : (
            <Table className="min-w-[700px]">
              <TableHeader>
                <TableRow className="border-gold/10 hover:bg-transparent">
                  <TableHead className="text-cream/60">Cliente</TableHead>
                  <TableHead className="text-cream/60">Contacto</TableHead>
                  <TableHead className="text-cream/60">Fecha</TableHead>
                  <TableHead className="text-cream/60">Hora</TableHead>
                  <TableHead className="text-cream/60">Comensales</TableHead>
                  <TableHead className="text-cream/60">Ocasión</TableHead>
                  <TableHead className="text-cream/60">Estado</TableHead>
                  <TableHead className="text-cream/60 text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r, i) => (
                  <motion.tr
                    key={r.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.3 }}
                    className="border-gold/5 hover:bg-gold/5/40 transition-colors"
                  >
                    <TableCell className="font-medium text-cream">{r.name}</TableCell>
                    <TableCell className="text-cream/70 text-xs">
                      <div>{r.email}</div>
                      <div className="text-cream/50">{r.phone}</div>
                    </TableCell>
                    <TableCell className="text-cream/70">{r.date}</TableCell>
                    <TableCell className="text-cream/70">{r.time}</TableCell>
                    <TableCell className="text-cream/70">{r.guests}</TableCell>
                    <TableCell className="text-cream/70 text-xs">
                      {r.occasion ?? "—"}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={r.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="size-8 text-cream/60 hover:text-gold"
                          onClick={() => setDetail(r)}
                          aria-label="Ver detalles"
                        >
                          <Eye className="size-4" />
                        </Button>
                        {r.status !== "confirmed" && (
                          <Button
                            size="icon"
                            variant="ghost"
                            className="size-8 text-cream/60 hover:text-emerald-400"
                            onClick={() => updateStatus(r.id, "confirmed")}
                            aria-label="Confirmar"
                          >
                            <Check className="size-4" />
                          </Button>
                        )}
                        {r.status !== "cancelled" && (
                          <Button
                            size="icon"
                            variant="ghost"
                            className="size-8 text-cream/60 hover:text-amber-400"
                            onClick={() => updateStatus(r.id, "cancelled")}
                            aria-label="Cancelar"
                          >
                            <X className="size-4" />
                          </Button>
                        )}
                        <Button
                          size="icon"
                          variant="ghost"
                          className="size-8 text-cream/60 hover:text-red-400"
                          onClick={() => setConfirmDelete(r)}
                          aria-label="Eliminar"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </Card>

      {/* Detail dialog */}
      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="bg-card border border-gold/25 text-cream sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-cream">
              Detalle de reserva
            </DialogTitle>
            <DialogDescription className="text-cream/50">
              Información completa del cliente
            </DialogDescription>
          </DialogHeader>
          {detail && (
            <div className="space-y-3 text-sm">
              <Row label="Cliente" value={detail.name} />
              <Row label="Email" value={detail.email} />
              <Row label="Teléfono" value={detail.phone} />
              <Row label="Fecha" value={detail.date} />
              <Row label="Hora" value={detail.time} />
              <Row label="Comensales" value={String(detail.guests)} />
              <Row label="Ocasión" value={detail.occasion || "—"} />
              <Row label="Estado" value={<StatusBadge status={detail.status} />} />
              <Row
                label="Notas"
                value={detail.notes || "—"}
              />
              <Row
                label="Registrada"
                value={new Date(detail.createdAt).toLocaleString("es-BO")}
              />
            </div>
          )}
          <DialogFooter>
            {detail && (
              <>
                <Button
                  variant="outline"
                  className="border-gold/30 text-cream hover:bg-gold/5"
                  onClick={() => updateStatus(detail.id, "cancelled")}
                  disabled={detail.status === "cancelled"}
                >
                  <X className="size-4" /> Cancelar
                </Button>
                <Button
                  className="bg-gold text-charcoal hover:bg-gold/90"
                  onClick={() => updateStatus(detail.id, "confirmed")}
                  disabled={detail.status === "confirmed"}
                >
                  <Check className="size-4" /> Confirmar
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <Dialog
        open={!!confirmDelete}
        onOpenChange={(o) => !o && setConfirmDelete(null)}
      >
        <DialogContent className="bg-card border border-red-500/30 text-cream sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display text-xl text-cream">
              Eliminar reserva
            </DialogTitle>
            <DialogDescription className="text-cream/60">
              ¿Seguro que deseas eliminar la reserva de{" "}
              <span className="text-cream font-medium">
                {confirmDelete?.name}
              </span>
              ? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              className="border-gold/30 text-cream"
              onClick={() => setConfirmDelete(null)}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={() => confirmDelete && deleteReservation(confirmDelete.id)}
            >
              <Trash2 className="size-4" /> Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-3 gap-2 border-b border-gold/10 pb-2">
      <span className="text-xs uppercase tracking-[0.15em] text-cream/40 col-span-1">
        {label}
      </span>
      <span className="col-span-2 text-cream/90">{value}</span>
    </div>
  );
}
