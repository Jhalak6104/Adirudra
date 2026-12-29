'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';

const Icon = {
  search: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
};

const NAV = [
  { href: '/', label: site.nav.home, match: (p: string) => p === '/' },
  { href: '/catalogue', label: site.nav.catalogue, match: (p: string, s: string) => p === '/catalogue' && !s },
  { href: '/catalogue?type=Mala', label: site.nav.malas, match: (_p: string, s: string) => s === 'Mala' },
  { href: '/catalogue?type=Bracelet', label: site.nav.bracelets, match: (_p: string, s: string) => s === 'Bracelet' },
  { href: '/#authenticity', label: site.nav.authenticity, match: () => false }
];

export default function Header() {
  const pathname = usePathname();
  const params = useSearchParams();
  const router = useRouter();
  const type = params.get('type') ?? '';
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);

  // Close the mobile menu when the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, type]);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  function onSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get('q');
    router.push(q ? `/catalogue?q=${encodeURIComponent(String(q))}` : '/catalogue');
    setSearchOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/">
          <Image src={site.brand.logo} alt="" width={40} height={40} priority />
          <span>{site.brand.name}</span>
        </Link>

        <nav
          className={menuOpen ? 'primary-nav is-open' : 'primary-nav'}
          id="primaryNav"
          aria-label="Main"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.match(pathname, type) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            type="button"
            aria-label="Search"
            aria-expanded={searchOpen}
            aria-controls="searchBar"
            onClick={() => setSearchOpen((v) => !v)}
          >
            {Icon.search}
          </button>
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="primaryNav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {Icon.menu}
          </button>
        </div>
      </div>

      <div className="search-bar" id="searchBar" hidden={!searchOpen}>
        <form onSubmit={onSearch} role="search">
          <input
            ref={searchInput}
            className="input"
            type="search"
            name="q"
            placeholder={site.nav.searchPlaceholder}
            aria-label="Search products"
          />
          <button className="button button--dark" type="submit">
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
