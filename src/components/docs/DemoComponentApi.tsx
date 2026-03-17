'use client';

import ReactHtmlParser from 'html-react-parser';

interface ApiProp {
  propName: string;
  type: string;
  default: string;
  desc: string;
}

interface ApiComponent {
  component: string;
  api: ApiProp[];
}

export interface DemoComponentApiProps {
  api?: ApiComponent[];
  hideApiTitle?: boolean;
  keyText?: string;
}

export default function DemoComponentApi({
  api = [],
  hideApiTitle = false,
  keyText = 'Props',
}: DemoComponentApiProps) {
  if (!api || api.length === 0) return null;

  return (
    <div>
      {!hideApiTitle && (
        <h3 className="text-2xl font-semibold mb-6">API</h3>
      )}

      {api.map((item, index) => (
        <div key={index} className="mb-8">
          <h4 className="text-lg font-semibold mb-4 text-primary">
            {item.component} {keyText}
          </h4>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100">
                    Property
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100">
                    Type
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100">
                    Default
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                {item.api.map((prop, propIndex) => (
                  <tr key={propIndex}>
                    <td className="px-4 py-3 text-sm font-mono text-primary">
                      {prop.propName}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {ReactHtmlParser(prop.type)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {ReactHtmlParser(prop.default)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {prop.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
