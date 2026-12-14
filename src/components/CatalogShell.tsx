import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function CatalogShell({ crumbs, children }: { crumbs: ReactNode; children: ReactNode }) {
  return (
    <>
      <header><div className="container nav">
        <Link className="brand" to="/"><div className="logo">YOUR<br />LOGO</div><div><strong>IPAC TECHNOLOGIES</strong><small>TECHNOLOGY • INNOVATION • TRUST</small></div></Link>
        <a className="nav-cta" href="/#contact">Contact Us</a>
      </div></header>
      <main><section><div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">{crumbs}</nav>
        {children}
        <p style={{ textAlign: "center", margin: "34px 0 0" }}><a className="btn" href="/#contact">Request a Quote</a></p>
      </div></section></main>
    </>
  );
}
