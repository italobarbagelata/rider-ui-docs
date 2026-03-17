'use client';

interface DemoTitleSectionProps {
  title?: string;
  desc?: string;
  className?: string;
}

export default function DemoTitleSection({
  title,
  desc,
  className = '',
}: DemoTitleSectionProps) {
  return (
    <div className={className}>
      {title && <h1 className="text-4xl font-bold mb-3">{title}</h1>}
      {desc && (
        <p className="text-lg text-gray-600 dark:text-gray-400">{desc}</p>
      )}
    </div>
  );
}
