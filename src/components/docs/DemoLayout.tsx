'use client';

import Container from '../shared/Container';
import Affix from '../shared/Affix';
import DemoCard, { type DemoCardProps } from './DemoCard';
import DemoTitleSection from './DemoTitleSection';
import DemoComponentApi, { type DemoComponentApiProps } from './DemoComponentApi';
import { Link } from 'react-scroll';
import type { ReactNode } from 'react';

export interface Demo extends Omit<DemoCardProps, 'id'> {
  mdName: string;
}

interface DemoLayoutProps extends DemoComponentApiProps {
  demos?: Demo[];
  header?: {
    title?: string;
    desc?: string;
  };
  extra?: ReactNode | string;
  note?: ReactNode | string;
}

export default function DemoLayout({
  demos = [],
  header = {},
  api,
  hideApiTitle,
  extra,
  note,
  keyText,
}: DemoLayoutProps) {
  return (
    <Container>
      <div>
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-12">
          {/* Main Content */}
          <div className="xl:col-span-4">
            <DemoTitleSection
              className="mb-10"
              title={header.title}
              desc={header.desc}
            />

            {demos.map((card) => (
              <div key={card.mdName} id={card.mdName}>
                <DemoCard
                  title={card.title}
                  desc={card.desc}
                  component={card.component}
                  code={card.code}
                  id={card.mdName}
                />
              </div>
            ))}

            {note && <div className="mt-10">{note}</div>}

            {api && (
              <div className="mt-10" id="api">
                <DemoComponentApi
                  hideApiTitle={hideApiTitle}
                  api={api}
                  keyText={keyText}
                />
              </div>
            )}

            {extra && <div className="mt-10">{extra}</div>}
          </div>

          {/* Table of Contents Sidebar */}
          <div className="hidden xl:block">
            <Affix offset={80}>
              <h6 className="font-bold uppercase tracking-wide mb-3 text-sm text-gray-500 dark:text-gray-400">
                Table of Content
              </h6>
              <ul className="text-gray-500 dark:text-gray-400 font-medium border-l border-gray-200 dark:border-gray-700 px-4 space-y-1">
                {demos.map((link) => (
                  <li key={`anchor${link.mdName}`} className="relative">
                    <Link
                      activeClass="text-primary font-semibold before:content-[''] before:absolute before:-left-[17px] before:bg-primary before:w-[3px] before:h-5 before:rounded"
                      className="cursor-pointer block py-2 hover:text-primary transition-colors duration-200"
                      to={link.mdName}
                      spy={true}
                      smooth={true}
                      duration={500}
                      offset={-80}
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
                {api && (
                  <li className="relative">
                    <Link
                      activeClass="text-primary font-semibold before:content-[''] before:absolute before:-left-[17px] before:bg-primary before:w-[3px] before:h-5 before:rounded"
                      className="cursor-pointer block py-2 hover:text-primary transition-colors duration-200"
                      to="api"
                      spy={true}
                      smooth={true}
                      duration={500}
                      offset={-80}
                    >
                      API
                    </Link>
                  </li>
                )}
              </ul>
            </Affix>
          </div>
        </div>
      </div>
    </Container>
  );
}
