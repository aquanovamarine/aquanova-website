"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FocusEvent, type KeyboardEvent } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ROUTES } from "@/utils/constants";
import { body } from "./fonts";
import { container, focusRing, pageScale } from "./layout";
import { ProductDropdown, ProductList } from "./ProductMenu";

// The navbar for every page: a pale blue rounded bar that floats over the top of the page and stays there on scroll.

// Every page has its own contact section; the other sections live on the home page.
const contact = "#contactus";

const links = [
  { label: "Solutions", href: ROUTES.homeProducts },
  { label: "Pricing", href: contact },
  { label: "About us", href: ROUTES.homeAbout },
];

const navItem = `rounded-md px-3 py-2 text-base font-semibold transition-colors hover:bg-white ${focusRing}`;

export default function SiteHeader() {
  const [productsOpen, setProductsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeAll = () => {
    setProductsOpen(false);
    setMenuOpen(false);
  };
  const closeOnEscape = (e: KeyboardEvent) => {
    if (e.key === "Escape") closeAll();
  };
  const closeOnLeave = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setProductsOpen(false);
  };

  return (
    <header
      onKeyDown={closeOnEscape}
      // Clicks beside the bar go through to the page.
      className={`${body.className} ${pageScale} ${container} pointer-events-none fixed inset-x-0 top-3 z-40 text-[#0B2F40] lg:top-5`}
    >
      <div className="pointer-events-auto flex h-14 items-center gap-2 rounded-full bg-[#E6F3F7] pl-5 pr-1.5 shadow-[0_14px_36px_-16px_rgba(4,20,33,0.5)] lg:h-16 lg:gap-8 lg:pl-7 lg:pr-2.5">
        <Link href={ROUTES.home} aria-label="Aquanova home" className={`flex-none rounded ${focusRing}`}>
          <Image src="/aquapro/aquanova-logo-dark.webp" alt="" width={360} height={61} priority className="h-auto w-[118px] lg:w-[128px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
            onBlur={closeOnLeave}
          >
            <button
              type="button"
              // Hovering has already opened the list, so a mouse click must not close it again.
              onClick={(e) => setProductsOpen(e.detail > 0 || !productsOpen)}
              aria-expanded={productsOpen}
              aria-controls="product-menu"
              className={`${navItem} flex items-center gap-1.5`}
            >
              Product
              <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} />
            </button>
            {productsOpen && (
              // The top padding bridges the gap, so the list stays open on the way to it.
              <div id="product-menu" className="absolute left-1/2 top-full -translate-x-1/2 pt-6">
                <ProductDropdown onNavigate={closeAll} />
              </div>
            )}
          </div>
          {links.map((l) => (
            <Link key={l.label} href={l.href} className={navItem}>
              {l.label}
            </Link>
          ))}
        </nav>

        <a
          href={contact}
          onClick={closeAll}
          className={`ml-auto inline-flex min-h-11 flex-none items-center rounded-full bg-[#C84319] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#A93714] lg:px-6 lg:text-base ${focusRing}`}
        >
          Talk to Sales
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={`flex size-11 flex-none items-center justify-center rounded-md lg:hidden ${focusRing}`}
        >
          {menuOpen ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          // Scrolls by itself when the screen is shorter than the menu (its max height leaves out the bar above it).
          className="pointer-events-auto absolute inset-x-6 top-full mt-2 max-h-[calc(100dvh-96px)] overflow-y-auto rounded-2xl bg-white px-3 pb-5 pt-4 text-[#0B2F40] shadow-[0_18px_30px_rgba(7,36,51,0.18)] lg:hidden"
        >
          <p className="px-3 pb-1 text-xs font-semibold tracking-[0.1em] text-[#4A6372]">PRODUCTS</p>
          <ProductList onNavigate={closeAll} />
          <ul className="m-0 mt-3 list-none border-t border-[#DCE5EA] p-0 pt-3">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={closeAll}
                  className={`flex min-h-12 items-center rounded-lg px-3 font-semibold hover:bg-[#E3F1F8] ${focusRing}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
