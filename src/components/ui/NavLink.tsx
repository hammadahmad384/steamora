import React from 'react';
import { PageRoute } from '../../types';
import { mapRouteToPath } from '../../utils/routes';

interface NavLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> {
  route: PageRoute;
  param?: string;
  onNavigate: (route: PageRoute, param?: string) => void;
  onAfterClick?: () => void;
  children: React.ReactNode;
}

/**
 * Semantic internal anchor link that renders a real crawlable <a href="/...">
 * in both SSR/prerendered HTML and client DOM, while preserving instant SPA navigation.
 */
export default function NavLink({
  route,
  param,
  onNavigate,
  onAfterClick,
  children,
  ...rest
}: NavLinkProps) {
  const href = mapRouteToPath(route, param);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey
    ) {
      return;
    }
    e.preventDefault();
    onNavigate(route, param);
    if (onAfterClick) {
      onAfterClick();
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
