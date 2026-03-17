'use client';

import { useState, type ReactNode } from 'react';
import ReactHtmlParser from 'html-react-parser';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface DemoCardProps {
  title: string;
  desc?: string;
  component: ReactNode;
  code?: string;
  id?: string;
}

export default function DemoCard({ title, desc = '', component, code, id }: DemoCardProps) {
  const [showCode, setShowCode] = useState(false);

  return (
    <div className="demo-card py-5" id={id}>
      <div className="mb-6">
        <h4 className="text-xl font-semibold">{title}</h4>
        {desc && (
          <div className="mt-1 text-gray-600 dark:text-gray-400 demo-card-description">
            {ReactHtmlParser(desc)}
          </div>
        )}
      </div>

      <div className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden bg-white dark:bg-gray-800">
        {/* Component Preview */}
        <div className="p-6">{component}</div>

        {/* Footer with code toggle */}
        {code && (
          <>
            <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 px-4 py-2 flex justify-end">
              <button
                onClick={() => setShowCode(!showCode)}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
                {showCode ? 'Hide Code' : 'Show Code'}
              </button>
            </div>

            {/* Code Block */}
            {showCode && (
              <div className="border-t border-gray-200 dark:border-gray-700">
                <SyntaxHighlighter
                  language="tsx"
                  style={oneDark}
                  customStyle={{
                    margin: 0,
                    borderRadius: 0,
                    fontSize: '0.875rem',
                  }}
                >
                  {code}
                </SyntaxHighlighter>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
