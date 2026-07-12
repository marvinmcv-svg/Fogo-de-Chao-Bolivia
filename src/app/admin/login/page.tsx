"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [show, setShow] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      toast({
        title: "Campos requeridos",
        description: "Ingresa usuario y contraseña.",
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        toast({
          title: "Acceso denegado",
          description: data.error ?? "Usuario o contraseña incorrectos",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }
      toast({ title: "Bienvenido", description: "Acceso concedido." });
      router.push("/admin");
      router.refresh();
    } catch {
      toast({
        title: "Error",
        description: "No se pudo iniciar sesión.",
        variant: "destructive",
      });
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-1/4 left-1/2 -translate-x-1/2 size-[60rem] rounded-full bg-ember/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-1/4 left-0 size-[40rem] rounded-full bg-gold/10 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md mx-4"
      >
        <div className="bg-card/60 backdrop-blur border border-gold/20 rounded-sm p-8 shadow-2xl">
          {/* Brand */}
          <div className="flex flex-col items-center text-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="flex items-center justify-center"
            >
              <img
                src="/brand/fogo-logo-white.png"
                alt="Fogo de Chão"
                className="h-14 w-auto ember-glow"
              />
            </motion.div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.35em] text-gold/70">
              Panel Administrativo
            </p>
          </div>

          <div className="gold-divider mb-8" />

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div className="space-y-2">
              <Label
                htmlFor="username"
                className="text-cream/80 text-xs uppercase tracking-[0.2em]"
              >
                Usuario
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gold/60" />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ingresa tu usuario"
                  autoComplete="username"
                  className="pl-10 pr-4 bg-background/60 border-gold/25 text-cream placeholder:text-cream/30 focus-visible:border-gold/50 focus-visible:ring-gold/20 h-11"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-cream/80 text-xs uppercase tracking-[0.2em]"
              >
                Contraseña
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gold/60" />
                <Input
                  id="password"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  autoComplete="current-password"
                  className="pl-10 pr-10 bg-background/60 border-gold/25 text-cream placeholder:text-cream/30 focus-visible:border-gold/50 focus-visible:ring-gold/20 h-11"
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/40 hover:text-gold transition-colors"
                  aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-gold text-charcoal hover:bg-gold/90 font-medium tracking-wide shadow-lg shadow-gold/20 disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 rounded-full border-2 border-charcoal/30 border-t-charcoal animate-spin" />
                  Verificando…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Ingresar
                  <ArrowRight className="size-4" />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-xs text-cream/40">
            Acceso restringido · Personal autorizado
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] text-cream/30 tracking-wide">
          © {new Date().getFullYear()} Fogo de Chão Bolivia · Santa Cruz de la Sierra
        </p>
      </motion.div>
    </div>
  );
}
