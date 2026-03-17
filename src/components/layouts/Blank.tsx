'use client';

interface BlankProps {
  children: React.ReactNode;
}

export default function Blank({ children }: BlankProps) {
  return (
    <div className="min-h-screen bg-background">
      <main className="min-h-screen">
        {children}
      </main>
    </div>
  );
}
