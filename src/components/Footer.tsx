import Link from "next/link";
import { legalLinks, nav, site } from "@/content/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="container-x pb-5 sm:pb-8">
      <div className="on-ink panel bg-ink px-6 py-16 text-white sm:px-12 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(40px,5.6vw,80px)] lg:col-span-8">Parlons de votre site.</h2>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link href="/contact/" className="btn btn-signal">
              Demander ma maquette
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="grand" colorway="negatif" height={86} />
          </div>
          <FooterCol title="Pages">
            <li>
              <Link href="/" className="hover:text-white">Accueil</Link>
            </li>
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </FooterCol>
          <FooterCol title="Contact">
            <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
            <li>{site.locality}, {site.region}</li>
          </FooterCol>
          <FooterCol title="Légal">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col gap-1 text-[14px] text-on-ink sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} FDC, studio web</p>
          {site.vat && <p>TVA {site.vat}</p>}
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="lg:col-span-2 lg:col-start-auto">
      <p className="text-[15px] font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-2 text-[15px] text-on-ink">{children}</ul>
    </div>
  );
}
