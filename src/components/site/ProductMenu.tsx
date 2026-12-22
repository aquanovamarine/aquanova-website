import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/utils/constants";
import { focusRing } from "./layout";
import { products, type Product } from "./products";

type MenuProps = {
  /** Called when a link is followed, so the navbar can close its menus. */
  onNavigate: () => void;
};

type ProductLinkProps = MenuProps & {
  product: Product;
  className: string;
  children: ReactNode;
};

// Products without a page yet are listed but not clickable.
function ProductLink({ product, onNavigate, className, children }: ProductLinkProps) {
  if (!product.href) return <div className={className}>{children}</div>;
  return (
    <Link href={product.href} onClick={onNavigate} className={`group ${className} ${focusRing}`}>
      {children}
    </Link>
  );
}

/** Wide screens: a teal "Products Overview" panel beside the product list. */
export function ProductDropdown({ onNavigate }: MenuProps) {
  return (
    <div className="relative w-[350px] rounded-lg bg-white shadow-lg">
      {/* Arrow pointing at the Product button */}
      <div
        aria-hidden="true"
        className="absolute -top-2 left-1/2 size-0 -translate-x-1/2 border-x-8 border-b-8 border-x-transparent border-b-white"
      />
      <div className="grid min-h-[180px] grid-cols-[120px_1fr] p-1">
        <div className="flex flex-col rounded-lg bg-[#13637D] p-4 text-white">
          <p className="mb-auto font-montserrat font-medium">
            Products <br /> Overview
          </p>
          <Link href={ROUTES.homeProducts} onClick={onNavigate} className={`mt-2 text-xs hover:underline ${focusRing}`}>
            Learn more
          </Link>
        </div>
        <ul className="m-0 flex list-none flex-col gap-3 p-3 pb-4">
          {products.map((product) => (
            <li key={product.title}>
              <ProductLink product={product} onNavigate={onNavigate} className="block rounded">
                <Image src="/prod-logo.svg" alt="" width={40} height={40} className="size-10 object-contain" />
                <span className="mt-2 block font-montserrat text-xs font-semibold leading-none text-[#0891B2] group-hover:underline">
                  {product.title}
                </span>
                <span className="mt-1 block text-xs leading-snug text-[#333333]">{product.description}</span>
              </ProductLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Phones and tablets: a plain list inside the navbar's menu. */
export function ProductList({ onNavigate }: MenuProps) {
  return (
    <ul className="m-0 flex list-none flex-col gap-1 p-0">
      {products.map((product) => (
        <li key={product.title}>
          <ProductLink product={product} onNavigate={onNavigate} className="block rounded-lg px-3 py-2.5">
            <span className="block text-sm font-semibold text-[#0B5E84] group-hover:underline">{product.title}</span>
            <span className="mt-0.5 block text-sm leading-snug text-[#3E5866]">{product.description}</span>
          </ProductLink>
        </li>
      ))}
    </ul>
  );
}
