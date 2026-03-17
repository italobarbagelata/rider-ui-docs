'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@rider-ui/rider-ui';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import ComponentShowcase from '@/components/landing/ComponentShowcase';
import TechStack from '@/components/landing/TechStack';
import LandingFooter from '@/components/landing/LandingFooter';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/landing" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                R
              </div>
              <span className="font-bold text-xl">Rider UI</span>
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                v1.0
              </span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/dashboards/ecommerce"
                className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                Dashboard
              </Link>
              <Link
                href="/ui-components/button"
                className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                Components
              </Link>
              <Link
                href="/guide/documentation"
                className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                Guide
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <ThemeSwitcher />
              <Link href="/dashboards/ecommerce" className="hidden sm:block">
                <Button size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main>
        <HeroSection />
        <FeaturesSection />
        <ComponentShowcase />
        <TechStack />
        <LandingFooter />
      </main>
    </div>
  );
}
