'use client'
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { scrollToHash } from '../lib/smoothScroll';

type SmoothLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** "#seccion" (misma página) o "/#seccion" (sección de la home). */
  href: string;
};

/**
 * Enlace a una sección con desplazamiento suave.
 * - "#id": desliza dentro de la página actual.
 * - "/#id": en la home desliza; desde otra página navega a la home y,
 *   al cargar, desliza hasta la sección (ver <SmoothScroll/>).
 */
export const SmoothLink = ({ href, onClick, children, ...rest }: SmoothLinkProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    // Respeta Ctrl/Cmd+clic para abrir en otra pestaña.
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;

    const isHomeHash = href.startsWith('/#');
    const hash = isHomeHash ? href.slice(1) : href;
    if (!hash.startsWith('#')) return;

    e.preventDefault();
    if (isHomeHash && pathname !== '/') {
      router.push(href, { scroll: false });
    } else {
      scrollToHash(hash);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
