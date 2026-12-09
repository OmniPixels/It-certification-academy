import type { Metadata } from "next";
import Link from "next/link";
import { ProgressProvider } from "@/components/progress-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Personal IT Certification Academy", template: "%s | IT Academy" },
  description: "Independent study for foundational IT certifications.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="header-inner">
      <Link className="brand" href="/"><span className="brand-icon" aria-hidden="true">IT</span><span>Certification Academy</span></Link>
      <nav aria-label="Main"><Link href="/#courses">Courses</Link><Link href="/review/">Review</Link></nav>
    </div></header>
    <ProgressProvider><main id="main" className="site-main">{children}</main></ProgressProvider>
    <footer className="site-footer">Independent exam preparation. Certification exam fees are separate.</footer>
  </body></html>;
}
