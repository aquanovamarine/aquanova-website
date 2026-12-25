export const CONTACT_DETAILS = {
  whatsappNumber: "+91 9901725805",
  email: "admin@aquanovamarine.com",
};

// Public address of the live site, used for canonical and social-share URLs.
export const SITE_URL = "https://www.aquanovamarine.com";

// Site page paths, shared so every link to a page points to the same place.
// Trailing slashes match next.config's `trailingSlash: true`.
export const ROUTES = {
  home: "/",
  homeProducts: "/#product",
  homeAbout: "/#aboutUs",
  aquapro: "/aquapro/",
  aquaproFeatures: "/aquapro/features/",
  aquashift: "/aquashift/",
  aquacrew: "/aquacrew/",
} as const;
