'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <Accordion defaultValue="item-1" className="w-full max-w-lg">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern for accordions.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>
          Yes. It comes with default styles that match the other components.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>
          Yes. It uses CSS transitions for smooth expand/collapse animations.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [value, setValue] = useState<string | undefined>('item-1');

  return (
    <div className="space-y-4 max-w-lg">
      <p className="text-sm text-muted-foreground">
        Current open: <strong>{value || 'none'}</strong>
      </p>
      <Accordion value={value} onValueChange={setValue}>
        <AccordionItem value="item-1">
          <AccordionTrigger>First Section</AccordionTrigger>
          <AccordionContent>
            This is the content for the first section.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Second Section</AccordionTrigger>
          <AccordionContent>
            This is the content for the second section.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

// Demo: With Icons
function WithIconsDemo() {
  const UserIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  const SettingsIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const SecurityIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );

  return (
    <Accordion defaultValue="account" className="w-full max-w-lg">
      <AccordionItem value="account">
        <AccordionTrigger icon={<UserIcon />}>Account Settings</AccordionTrigger>
        <AccordionContent>
          Manage your account preferences, profile information, and email settings.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="preferences">
        <AccordionTrigger icon={<SettingsIcon />}>Preferences</AccordionTrigger>
        <AccordionContent>
          Customize your experience with theme, language, and notification options.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="security">
        <AccordionTrigger icon={<SecurityIcon />}>Security</AccordionTrigger>
        <AccordionContent>
          Configure two-factor authentication, manage sessions, and security keys.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

// Demo: FAQ Style
function FAQDemo() {
  return (
    <div className="max-w-lg">
      <h3 className="text-lg font-semibold mb-4">Frequently Asked Questions</h3>
      <Accordion>
        <AccordionItem value="faq-1">
          <AccordionTrigger>How do I cancel my subscription?</AccordionTrigger>
          <AccordionContent>
            You can cancel your subscription at any time from your account settings.
            Go to Settings &gt; Billing &gt; Cancel Subscription.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-2">
          <AccordionTrigger>Can I get a refund?</AccordionTrigger>
          <AccordionContent>
            Yes, we offer a 30-day money-back guarantee. Contact our support team
            to process your refund.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-3">
          <AccordionTrigger>How do I upgrade my plan?</AccordionTrigger>
          <AccordionContent>
            Visit your account settings and click on "Upgrade Plan". You will only
            be charged the prorated difference.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

const demoHeader = {
  title: 'Accordion',
  desc: 'A vertically stacked set of interactive headings that reveal content sections.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic accordion with collapsible sections.', component: <BasicDemo /> },
  { mdName: 'Controlled', title: 'Controlled', desc: 'Controlled accordion with external state management.', component: <ControlledDemo /> },
  { mdName: 'WithIcons', title: 'With Icons', desc: 'Accordion triggers with icons.', component: <WithIconsDemo /> },
  { mdName: 'FAQ', title: 'FAQ Style', desc: 'Common FAQ layout pattern.', component: <FAQDemo /> },
];

const demoApi = [
  {
    component: 'Accordion',
    api: [
      { propName: 'defaultValue', type: '<code>string</code>', default: '-', desc: 'Default open item ID (uncontrolled)' },
      { propName: 'value', type: '<code>string</code>', default: '-', desc: 'Controlled open item ID' },
      { propName: 'onValueChange', type: '<code>(value: string | undefined) => void</code>', default: '-', desc: 'Callback when open item changes' },
    ],
  },
  {
    component: 'AccordionItem',
    api: [
      { propName: 'value', type: '<code>string</code>', default: '-', desc: 'Unique item identifier (required)' },
    ],
  },
  {
    component: 'AccordionTrigger',
    api: [
      { propName: 'icon', type: '<code>ReactNode</code>', default: '-', desc: 'Icon before the trigger text' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Trigger label' },
    ],
  },
  {
    component: 'AccordionContent',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Content to reveal' },
    ],
  },
];

export default function AccordionPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
