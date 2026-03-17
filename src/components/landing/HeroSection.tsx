'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@rider-ui/rider-ui';

export default function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Build beautiful interfaces
            <br />
            <span className="text-primary">faster than ever</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            A modern React component library with beautiful design, accessibility built-in,
            and seamless dark mode support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboards/ecommerce">
              <Button size="lg">
                Explore Dashboard
              </Button>
            </Link>
            <Link href="/ui-components/button">
              <Button variant="outline" size="lg">
                View Components
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
