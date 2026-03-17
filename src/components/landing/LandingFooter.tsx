'use client';

import Link from 'next/link';

export default function LandingFooter() {
  return (
    <footer className="py-12 border-t">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              R
            </div>
            <span className="font-bold">Rider UI</span>
          </div>

          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/dashboards/ecommerce" className="hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <Link href="/ui-components/button" className="hover:text-foreground transition-colors">
              Components
            </Link>
            <Link href="/guide/documentation" className="hover:text-foreground transition-colors">
              Documentation
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">
            Rider UI v1.0
          </p>
        </div>
      </div>
    </footer>
  );
}
