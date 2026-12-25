import { ROUTES } from "@/utils/constants";

export type Product = {
  title: string;
  description: string;
  /** Page for the product; leave it out until the page exists. */
  href?: string;
};

// The only product list: the navbar and the landing page cards both read it.
export const products: Product[] = [
  {
    title: "AQUAPRO",
    description: "A Comprehensive platform to manage all the technical processes onboard",
    href: ROUTES.aquapro,
  },
  {
    title: "AQUASHIFT",
    description:
      "A Platform to manage work and rest hours of the onboard staff in compliance with MLC & STCW regulations",
    href: ROUTES.aquashift,
  },
  {
    title: "AQUACREW",
    description: "A platform for end-to-end crew management",
    href: ROUTES.aquacrew,
  },
];
