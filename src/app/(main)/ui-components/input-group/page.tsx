'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { InputGroup, Addon, Input, Button } from '@rider-ui/rider-ui';
import { FiSearch, FiDollarSign, FiMail, FiLock } from 'react-icons/fi';

const demoHeader = {
  title: 'Input Group',
  desc: 'Combine inputs with addons for enhanced form fields.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic',
    desc: 'Input with text addon.',
    component: (
      <div className="max-w-md">
        <InputGroup>
          <Addon>https://</Addon>
          <Input placeholder="example.com" />
        </InputGroup>
      </div>
    ),
  },
  {
    mdName: 'IconAddon',
    title: 'Icon Addon',
    desc: 'Input with icon addon.',
    component: (
      <div className="space-y-4 max-w-md">
        <InputGroup>
          <Addon><FiSearch className="w-4 h-4" /></Addon>
          <Input placeholder="Search..." />
        </InputGroup>
        <InputGroup>
          <Addon><FiMail className="w-4 h-4" /></Addon>
          <Input placeholder="Email address" type="email" />
        </InputGroup>
        <InputGroup>
          <Addon><FiLock className="w-4 h-4" /></Addon>
          <Input placeholder="Password" type="password" />
        </InputGroup>
      </div>
    ),
  },
  {
    mdName: 'BothSides',
    title: 'Both Sides',
    desc: 'Addons on both sides of the input.',
    component: (
      <div className="max-w-md">
        <InputGroup>
          <Addon><FiDollarSign className="w-4 h-4" /></Addon>
          <Input placeholder="0.00" type="number" />
          <Addon>.00</Addon>
        </InputGroup>
      </div>
    ),
  },
  {
    mdName: 'WithButton',
    title: 'With Button',
    desc: 'Input group with button addon.',
    component: (
      <div className="max-w-md">
        <InputGroup>
          <Input placeholder="Search..." />
          <Button>Search</Button>
        </InputGroup>
      </div>
    ),
  },
  {
    mdName: 'Sizes',
    title: 'Sizes',
    desc: 'Input groups in different sizes.',
    component: (
      <div className="space-y-4 max-w-md">
        <InputGroup size="sm">
          <Addon>@</Addon>
          <Input placeholder="Small" />
        </InputGroup>
        <InputGroup size="md">
          <Addon>@</Addon>
          <Input placeholder="Medium" />
        </InputGroup>
        <InputGroup size="lg">
          <Addon>@</Addon>
          <Input placeholder="Large" />
        </InputGroup>
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'InputGroup',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Addon and Input elements' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Group size' },
    ],
  },
  {
    component: 'Addon',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Addon content (text or icon)' },
      { propName: 'placement', type: `<code>'start'</code> | <code>'end'</code>`, default: 'auto', desc: 'Addon placement' },
    ],
  },
];

export default function InputGroupPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
