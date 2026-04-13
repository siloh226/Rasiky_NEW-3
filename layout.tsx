import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CartButton } from "@/components/ui/cart-button";
import CartDrawer from "@/components/ui/cart-drawer";
import { ClientOnly } from "@/components/ui/client-only";
import PreviewBanner from "@/components/ui/preview-banner";
import { AnalyticsWrapper } from "@/components/analytics-wrapper";

export const metadata: Metadata = {
  title: "Rasiky | Kitchens, Joinery, and Pro Tools",
  description:
    "Rasiky designs and installs bespoke kitchens, cupboards, and joinery while supplying professional tools through our online store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans bg-background text-foreground min-h-screen flex flex-col antialiased selection:bg-primary selection:text-white">
        <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 bg-background/70 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-full transition-all duration-300">
          <div className="px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="text-lg sm:text-xl font-bold font-heading tracking-tight text-foreground flex items-center gap-1"
            >
              RASIKY<span className="text-primary">.</span>
            </Link>

            <nav className="hidden md:flex gap-6 lg:gap-8 text-[11px] font-bold tracking-[0.15em] uppercase text-muted-foreground font-mono">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/products" className="hover:text-primary transition-colors">
                Store
              </Link>
              <Link href="/portfolio" className="hover:text-primary transition-colors">
                Portfolio
              </Link>
              <Link href="/testimonials" className="hover:text-primary transition-colors">
                Reviews
              </Link>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <ClientOnly>
                <CartButton />
              </ClientOnly>
              <Link
                href="/contact"
                className="hidden md:inline-flex bg-foreground text-background px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-colors shadow-lg shadow-black/10"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </header>

        <ClientOnly>
          <PreviewBanner />
          <CartDrawer />
        </ClientOnly>

        <AnalyticsWrapper>
          <div className="flex-1">{children}</div>
        </AnalyticsWrapper>

        <footer className="bg-secondary/20 py-16 border-t border-border/10 relative z-10">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm text-muted-foreground">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-foreground font-heading font-medium mb-4 uppercase text-xs tracking-widest text-primary">
                RASIKY.
              </h3>
              <p className="font-medium leading-relaxed max-w-sm">
                Premium kitchen and joinery craftsmanship with a practical online store for contractors and installers.
              </p>
            </div>
            <div>
              <h3 className="text-foreground font-heading font-medium mb-4 uppercase text-xs tracking-widest text-primary">
                Links
              </h3>
              <div className="flex flex-col gap-3 font-medium text-sm">
                <Link href="/products" className="hover:text-primary transition-colors">
                  Tool Store
                </Link>
                <Link href="/portfolio" className="hover:text-primary transition-colors">
                  Portfolio
                </Link>
                <Link href="/testimonials" className="hover:text-primary transition-colors">
                  Testimonials
                </Link>
                <Link href="/admin/login" className="text-primary/60 hover:text-primary transition-colors">
                  Pro Portal
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-foreground font-heading font-medium mb-4 uppercase text-xs tracking-widest text-primary">
                Contact
              </h3>
              <p className="font-medium text-sm">Email: info@rasiky.com</p>
            </div>
          </div>
          <div className="container mx-auto px-6 mt-16 pt-8 border-t border-border/10 text-center text-[10px] text-muted-foreground font-black uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Rasiky Industry. Built for precision.
          </div>
        </footer>
      </body>
    </html>
  );
}
