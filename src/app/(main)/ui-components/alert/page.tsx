'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Alert } from '@rider-ui/rider-ui';

// Icons
const InfoIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const SuccessIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const WarningIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

const ErrorIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// Demo: Basic
function BasicDemo() {
  return (
    <div className="space-y-3">
      <Alert>This is a default alert message.</Alert>
    </div>
  );
}

// Demo: Variants
function VariantsDemo() {
  return (
    <div className="space-y-3">
      <Alert variant="info" icon={<InfoIcon />}>
        This is an info alert.
      </Alert>
      <Alert variant="success" icon={<SuccessIcon />}>
        This is a success alert.
      </Alert>
      <Alert variant="warning" icon={<WarningIcon />}>
        This is a warning alert.
      </Alert>
      <Alert variant="error" icon={<ErrorIcon />}>
        This is an error alert.
      </Alert>
    </div>
  );
}

// Demo: With Title
function TitleDemo() {
  return (
    <div className="space-y-3">
      <Alert variant="success" icon={<SuccessIcon />} title="Success!">
        Your changes have been saved successfully.
      </Alert>
      <Alert variant="warning" icon={<WarningIcon />} title="Attention Required">
        Please review the following items before proceeding.
      </Alert>
      <Alert variant="error" icon={<ErrorIcon />} title="Error Occurred">
        Something went wrong. Please try again later.
      </Alert>
      <Alert variant="info" icon={<InfoIcon />} title="Did you know?">
        You can customize this component with various props.
      </Alert>
    </div>
  );
}

// Demo: Closable
function ClosableDemo() {
  const [alerts, setAlerts] = useState([
    { id: 1, variant: 'success' as const, message: 'Closable success alert' },
    { id: 2, variant: 'warning' as const, message: 'Closable warning alert' },
    { id: 3, variant: 'info' as const, message: 'Closable info alert' },
  ]);

  const icons = {
    success: <SuccessIcon />,
    warning: <WarningIcon />,
    info: <InfoIcon />,
    error: <ErrorIcon />,
  };

  const removeAlert = (id: number) => {
    setAlerts(alerts.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-3">
      {alerts.length === 0 ? (
        <p className="text-muted-foreground text-sm">
          All alerts have been dismissed. Refresh to see them again.
        </p>
      ) : (
        alerts.map((alert) => (
          <Alert
            key={alert.id}
            variant={alert.variant}
            icon={icons[alert.variant]}
            onClose={() => removeAlert(alert.id)}
          >
            {alert.message}
          </Alert>
        ))
      )}
    </div>
  );
}

// Demo: Custom Icon
function CustomIconDemo() {
  return (
    <div className="space-y-3">
      <Alert
        variant="info"
        icon={
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        }
      >
        Alert with custom notification icon.
      </Alert>
      <Alert variant="success" icon={<span className="text-xl">🎉</span>}>
        Alert with emoji as icon.
      </Alert>
    </div>
  );
}

const demoHeader = {
  title: 'Alert',
  desc: 'Alerts are used to feedback to the user action or system activity.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic usage of alert.', component: <BasicDemo /> },
  { mdName: 'Variants', title: 'Variants', desc: 'Alert supports <code>info</code>, <code>success</code>, <code>warning</code>, and <code>error</code> variants.', component: <VariantsDemo /> },
  { mdName: 'Title', title: 'With Title', desc: 'Alert can have a title with the <code>title</code> prop.', component: <TitleDemo /> },
  { mdName: 'Closable', title: 'Closable', desc: 'Set <code>onClose</code> prop to display close button.', component: <ClosableDemo /> },
  { mdName: 'CustomIcon', title: 'Custom Icon', desc: 'Icon can be customized using the <code>icon</code> prop.', component: <CustomIconDemo /> },
];

const demoApi = [
  {
    component: 'Alert',
    api: [
      { propName: 'variant', type: `<code>'default'</code> | <code>'info'</code> | <code>'success'</code> | <code>'warning'</code> | <code>'error'</code>`, default: `<code>'default'</code>`, desc: 'The style variant of the alert' },
      { propName: 'title', type: `<code>string</code>`, default: `-`, desc: 'Alert title' },
      { propName: 'icon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon to display' },
      { propName: 'onClose', type: `<code>() => void</code>`, default: `-`, desc: 'Callback when close button is clicked' },
    ],
  },
];

export default function AlertPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
