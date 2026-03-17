export interface NavItem {
  key: string;
  path: string;
  title: string;
  icon?: string;
}

export interface NavSubgroup {
  title: string;
  items: NavItem[];
}

export interface NavGroup {
  groupTitle: string;
  items?: NavItem[];
  subgroups?: NavSubgroup[];
}

// Navegación principal del sitio (estructura tipo ECME)
export const mainNav: NavGroup[] = [
  {
    groupTitle: 'Dashboards',
    items: [
      { key: 'dashboard-ecommerce', path: '/dashboards/ecommerce', title: 'Ecommerce' },
      { key: 'dashboard-project', path: '/dashboards/project', title: 'Project' },
      { key: 'dashboard-marketing', path: '/dashboards/marketing', title: 'Marketing' },
      { key: 'dashboard-analytic', path: '/dashboards/analytic', title: 'Analytic' },
    ],
  },
  {
    groupTitle: 'Concepts',
    items: [
      { key: 'calendar', path: '/concepts/calendar', title: 'Calendar' },
      { key: 'chat', path: '/concepts/chat', title: 'Chat' },
      { key: 'mail', path: '/concepts/mail', title: 'Mail' },
      { key: 'customers', path: '/concepts/customers', title: 'Customers' },
      { key: 'products', path: '/concepts/products', title: 'Products' },
      { key: 'orders', path: '/concepts/orders', title: 'Orders' },
      { key: 'invoices', path: '/concepts/invoices', title: 'Invoices' },
      { key: 'kanban', path: '/concepts/kanban', title: 'Kanban' },
      { key: 'file-manager', path: '/concepts/file-manager', title: 'File Manager' },
      { key: 'help-center', path: '/concepts/help-center', title: 'Help Center' },
      { key: 'account', path: '/concepts/account/settings', title: 'Account' },
    ],
  },
  {
    groupTitle: 'UI Components',
    subgroups: [
      {
        title: 'Common',
        items: [
          { key: 'button', path: '/ui-components/button', title: 'Button' },
          { key: 'grid', path: '/ui-components/grid', title: 'Grid' },
          { key: 'typography', path: '/ui-components/typography', title: 'Typography' },
          { key: 'icons', path: '/ui-components/icons', title: 'Icons' },
        ],
      },
      {
        title: 'Layout',
        items: [
          { key: 'accordion', path: '/ui-components/accordion', title: 'Accordion' },
          { key: 'container', path: '/ui-components/container', title: 'Container' },
          { key: 'divider', path: '/ui-components/divider', title: 'Divider' },
          { key: 'stack', path: '/ui-components/stack', title: 'Stack' },
        ],
      },
      {
        title: 'Feedback',
        items: [
          { key: 'alert', path: '/ui-components/alert', title: 'Alert' },
          { key: 'progress', path: '/ui-components/progress', title: 'Progress' },
          { key: 'skeleton', path: '/ui-components/skeleton', title: 'Skeleton' },
          { key: 'spinner', path: '/ui-components/spinner', title: 'Spinner' },
          { key: 'toast', path: '/ui-components/toast', title: 'Toast' },
        ],
      },
      {
        title: 'Overlay',
        items: [
          { key: 'alert-dialog', path: '/ui-components/alert-dialog', title: 'Alert Dialog' },
          { key: 'dialog', path: '/ui-components/dialog', title: 'Dialog' },
          { key: 'drawer', path: '/ui-components/drawer', title: 'Drawer' },
          { key: 'modal', path: '/ui-components/modal', title: 'Modal' },
          { key: 'popover', path: '/ui-components/popover', title: 'Popover' },
        ],
      },
      {
        title: 'Data Display',
        items: [
          { key: 'avatar', path: '/ui-components/avatar', title: 'Avatar' },
          { key: 'badge', path: '/ui-components/badge', title: 'Badge' },
          { key: 'ui-calendar', path: '/ui-components/calendar', title: 'Calendar' },
          { key: 'card', path: '/ui-components/card', title: 'Card' },
          { key: 'table', path: '/ui-components/table', title: 'Table' },
          { key: 'tag', path: '/ui-components/tag', title: 'Tag' },
          { key: 'timeline', path: '/ui-components/timeline', title: 'Timeline' },
          { key: 'tooltip', path: '/ui-components/tooltip', title: 'Tooltip' },
        ],
      },
      {
        title: 'Forms',
        items: [
          { key: 'checkbox', path: '/ui-components/checkbox', title: 'Checkbox' },
          { key: 'date-picker', path: '/ui-components/date-picker', title: 'Date Picker' },
          { key: 'form-control', path: '/ui-components/form-control', title: 'Form Control' },
          { key: 'input', path: '/ui-components/input', title: 'Input' },
          { key: 'input-group', path: '/ui-components/input-group', title: 'Input Group' },
          { key: 'radio', path: '/ui-components/radio', title: 'Radio' },
          { key: 'segment', path: '/ui-components/segment', title: 'Segment' },
          { key: 'select', path: '/ui-components/select', title: 'Select' },
          { key: 'slider', path: '/ui-components/slider', title: 'Slider' },
          { key: 'switch', path: '/ui-components/switch', title: 'Switch' },
          { key: 'time-input', path: '/ui-components/time-input', title: 'Time Input' },
          { key: 'upload', path: '/ui-components/upload', title: 'Upload' },
        ],
      },
      {
        title: 'Navigation',
        items: [
          { key: 'breadcrumb', path: '/ui-components/breadcrumb', title: 'Breadcrumb' },
          { key: 'dropdown', path: '/ui-components/dropdown', title: 'Dropdown' },
          { key: 'menu', path: '/ui-components/menu', title: 'Menu' },
          { key: 'navbar', path: '/ui-components/navbar', title: 'Navbar' },
          { key: 'pagination', path: '/ui-components/pagination', title: 'Pagination' },
          { key: 'sidebar', path: '/ui-components/sidebar', title: 'Sidebar' },
          { key: 'steps', path: '/ui-components/steps', title: 'Steps' },
          { key: 'tabs', path: '/ui-components/tabs', title: 'Tabs' },
        ],
      },
      {
        title: 'Graph',
        items: [
          { key: 'charts', path: '/ui-components/charts', title: 'Charts' },
        ],
      },
    ],
  },
  {
    groupTitle: 'Blocks',
    items: [
      { key: 'blocks', path: '/blocks', title: 'All Blocks' },
      { key: 'blocks-auth', path: '/blocks/auth', title: 'Authentication' },
      { key: 'blocks-forms', path: '/blocks/forms', title: 'Forms' },
      { key: 'blocks-chat', path: '/blocks/chat', title: 'Chat' },
    ],
  },
  {
    groupTitle: 'Authentication',
    items: [
      { key: 'sign-in', path: '/auth/sign-in', title: 'Sign In' },
      { key: 'sign-up', path: '/auth/sign-up', title: 'Sign Up' },
      { key: 'forgot-password', path: '/auth/forgot-password', title: 'Forgot Password' },
      { key: 'otp', path: '/auth/otp', title: 'OTP' },
    ],
  },
  {
    groupTitle: 'Others',
    items: [
      { key: 'access-denied', path: '/access-denied', title: 'Access Denied' },
      { key: 'landing', path: '/landing', title: 'Landing' },
    ],
  },
  {
    groupTitle: 'Guide',
    items: [
      { key: 'documentation', path: '/guide/documentation', title: 'Documentation' },
      { key: 'shared-components', path: '/guide/shared-components', title: 'Shared Components' },
      { key: 'utilities', path: '/guide/utilities', title: 'Utilities' },
      { key: 'changelog', path: '/guide/changelog', title: 'Changelog' },
    ],
  },
];

// Navegación de UI Components (legacy - mantenida para compatibilidad)
export const uiComponentsNav: NavGroup[] = [
  {
    groupTitle: 'Common',
    items: [
      { key: 'button', path: '/ui-components/button', title: 'Button' },
      { key: 'grid', path: '/ui-components/grid', title: 'Grid' },
      { key: 'typography', path: '/ui-components/typography', title: 'Typography' },
      { key: 'icons', path: '/ui-components/icons', title: 'Icons' },
    ],
  },
  {
    groupTitle: 'Layout',
    items: [
      { key: 'accordion', path: '/ui-components/accordion', title: 'Accordion' },
      { key: 'container', path: '/ui-components/container', title: 'Container' },
      { key: 'divider', path: '/ui-components/divider', title: 'Divider' },
      { key: 'stack', path: '/ui-components/stack', title: 'Stack' },
    ],
  },
  {
    groupTitle: 'Feedback',
    items: [
      { key: 'alert', path: '/ui-components/alert', title: 'Alert' },
      { key: 'progress', path: '/ui-components/progress', title: 'Progress' },
      { key: 'skeleton', path: '/ui-components/skeleton', title: 'Skeleton' },
      { key: 'spinner', path: '/ui-components/spinner', title: 'Spinner' },
      { key: 'toast', path: '/ui-components/toast', title: 'Toast' },
    ],
  },
  {
    groupTitle: 'Overlay',
    items: [
      { key: 'alert-dialog', path: '/ui-components/alert-dialog', title: 'Alert Dialog' },
      { key: 'dialog', path: '/ui-components/dialog', title: 'Dialog' },
      { key: 'drawer', path: '/ui-components/drawer', title: 'Drawer' },
      { key: 'modal', path: '/ui-components/modal', title: 'Modal' },
      { key: 'popover', path: '/ui-components/popover', title: 'Popover' },
    ],
  },
  {
    groupTitle: 'Data Display',
    items: [
      { key: 'avatar', path: '/ui-components/avatar', title: 'Avatar' },
      { key: 'badge', path: '/ui-components/badge', title: 'Badge' },
      { key: 'calendar', path: '/ui-components/calendar', title: 'Calendar' },
      { key: 'card', path: '/ui-components/card', title: 'Card' },
      { key: 'table', path: '/ui-components/table', title: 'Table' },
      { key: 'tag', path: '/ui-components/tag', title: 'Tag' },
      { key: 'timeline', path: '/ui-components/timeline', title: 'Timeline' },
      { key: 'tooltip', path: '/ui-components/tooltip', title: 'Tooltip' },
    ],
  },
  {
    groupTitle: 'Forms',
    items: [
      { key: 'checkbox', path: '/ui-components/checkbox', title: 'Checkbox' },
      { key: 'date-picker', path: '/ui-components/date-picker', title: 'Date Picker' },
      { key: 'form-control', path: '/ui-components/form-control', title: 'Form Control' },
      { key: 'input', path: '/ui-components/input', title: 'Input' },
      { key: 'input-group', path: '/ui-components/input-group', title: 'Input Group' },
      { key: 'radio', path: '/ui-components/radio', title: 'Radio' },
      { key: 'segment', path: '/ui-components/segment', title: 'Segment' },
      { key: 'select', path: '/ui-components/select', title: 'Select' },
      { key: 'slider', path: '/ui-components/slider', title: 'Slider' },
      { key: 'switch', path: '/ui-components/switch', title: 'Switch' },
      { key: 'time-input', path: '/ui-components/time-input', title: 'Time Input' },
      { key: 'upload', path: '/ui-components/upload', title: 'Upload' },
    ],
  },
  {
    groupTitle: 'Navigation',
    items: [
      { key: 'breadcrumb', path: '/ui-components/breadcrumb', title: 'Breadcrumb' },
      { key: 'dropdown', path: '/ui-components/dropdown', title: 'Dropdown' },
      { key: 'menu', path: '/ui-components/menu', title: 'Menu' },
      { key: 'navbar', path: '/ui-components/navbar', title: 'Navbar' },
      { key: 'pagination', path: '/ui-components/pagination', title: 'Pagination' },
      { key: 'sidebar', path: '/ui-components/sidebar', title: 'Sidebar' },
      { key: 'steps', path: '/ui-components/steps', title: 'Steps' },
      { key: 'tabs', path: '/ui-components/tabs', title: 'Tabs' },
    ],
  },
  {
    groupTitle: 'Graph',
    items: [
      { key: 'charts', path: '/ui-components/charts', title: 'Charts' },
    ],
  },
  {
    groupTitle: 'Blocks',
    items: [
      { key: 'blocks', path: '/blocks', title: 'All Blocks' },
      { key: 'blocks-auth', path: '/blocks/auth', title: 'Authentication' },
      { key: 'blocks-forms', path: '/blocks/forms', title: 'Forms' },
      { key: 'blocks-chat', path: '/blocks/chat', title: 'Chat' },
    ],
  },
];
