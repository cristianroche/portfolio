export type NavigationLinks = readonly (readonly [label: string, href: string])[];

export function navigationLinkState(pathname: string, href: string) {
  const current = pathname === href;
  return {
    'aria-current': current ? 'page' as const : undefined,
    'data-active': current || pathname.startsWith(`${href}/`) ? '' : undefined,
  };
}
