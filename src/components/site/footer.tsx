"use client";

import { Flame, Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";
import type { SettingMap } from "@/lib/content";

export function Footer({ settings }: { settings?: SettingMap }) {
  const name = settings?.restaurant_name ?? "Fogo de Chão";
  const address = settings?.address ?? "4to Anillo San Martín, Santa Cruz de la Sierra, Bolivia";
  const phone = settings?.phone ?? "+591 3 333 4444";
  const email = settings?.email ?? "reservas@fogodechao.bo";
  const instagram = settings?.instagram ?? "https://www.instagram.com/fogodechao.bo/?hl=es";
  const facebook = settings?.facebook ?? "https://www.facebook.com/fogodechaobolivia";
  const whatsapp = settings?.whatsapp ?? "+591 700 00000";

  return (
    <footer className="relative bg-charcoal border-t border-gold/15 mt-auto">
      {/* Top ember glow */}
      <div className="absolute -top-px left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="container mx-auto max-w-7xl px-5 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/brand/fogo-logo-white.png"
                alt="Fogo de Chão"
                className="h-9 w-auto drop-shadow-[0_0_12px_rgba(212,175,111,0.25)]"
              />
              <span className="flex flex-col leading-none border-l border-gold/25 pl-3">
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold/80">
                  Bolivia
                </span>
                <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-cream/50 mt-0.5">
                  Rodizio
                </span>
              </span>
            </div>
            <p className="text-cream/55 text-sm leading-relaxed max-w-md mb-6">
              La auténtica tradición del churrasco gaúcho traída al corazón de Santa
              Cruz de la Sierra. Fuego, paciencia y hospitalidad brasileña desde 1979.
            </p>
            <div className="flex items-center gap-3">
              <SocialLink href={instagram} label="Instagram">
                <Instagram className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={facebook} label="Facebook">
                <Facebook className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`} label="WhatsApp">
                <span className="text-sm font-bold">W</span>
              </SocialLink>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-base text-gold mb-4">Explora</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "#about", label: "Nuestra Tradición" },
                { href: "#experience", label: "La Experiencia" },
                { href: "#cuts", label: "Los Cortes" },
                { href: "#videos", label: "Videos" },
                { href: "#gallery", label: "Galería" },
                { href: "#reservations", label: "Reservar Mesa" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-cream/55 hover:text-gold transition-colors duration-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-base text-gold mb-4">Contacto</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 text-cream/55">
                <MapPin className="h-4 w-4 text-gold/70 mt-0.5 shrink-0" strokeWidth={1.5} />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold/70 shrink-0" strokeWidth={1.5} />
                <a href={`tel:${phone}`} className="text-cream/55 hover:text-gold transition-colors">
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold/70 shrink-0" strokeWidth={1.5} />
                <a href={`mailto:${email}`} className="text-cream/55 hover:text-gold transition-colors">
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-7 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/40 text-xs text-center md:text-left">
            © {new Date().getFullYear()} {name} Bolivia. Todos los derechos
            reservados. Hecho con fuego en Santa Cruz de la Sierra.
          </p>
          <div className="flex items-center gap-5 text-xs">
            <a href="#" className="text-cream/40 hover:text-gold transition-colors">
              Términos
            </a>
            <a href="#" className="text-cream/40 hover:text-gold transition-colors">
              Privacidad
            </a>
            <a href="/admin/login" className="text-gold/50 hover:text-gold transition-colors">
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/25 bg-gold/5 text-cream/70 hover:text-gold hover:border-gold/60 hover:bg-gold/10 transition-all duration-300"
    >
      {children}
    </a>
  );
}
