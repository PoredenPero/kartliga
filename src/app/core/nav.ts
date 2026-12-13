/** Povezave glavne navigacije (uporabljata jih glava in mobilni meni). */
export interface NavLink {
  path: string;
  label: string;
  exact: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { path: '/', label: 'Domov', exact: true },
  { path: '/prvenstvo', label: 'Prvenstvo', exact: false },
  { path: '/dirke', label: 'Dirke', exact: false },
  { path: '/vozniki', label: 'Vozniki', exact: false },
  { path: '/o-ligi', label: 'O ligi', exact: false },
];

export const ROLE_LABELS = {
  voznik: 'Voznik',
  sodnik: 'Sodnik',
  admin: 'Administrator',
} as const;
