import { CONTACT_DETAILS, ROUTES, SITE_URL } from "@/utils/constants";

// Contact and page links used across the AquaPro pages.

export const demoMailto = `mailto:${CONTACT_DETAILS.email}?subject=${encodeURIComponent("AquaPro demo request")}`;
export const emailMailto = `mailto:${CONTACT_DETAILS.email}`;
export const whatsappUrl = `https://wa.me/${CONTACT_DETAILS.whatsappNumber.replace(/\D/g, "")}`;

/** Absolute URL of a site path, for canonical and social-share tags. */
export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** Link to one feature's table on the full feature list. */
export const featureUrl = (id: string) => `${ROUTES.aquaproFeatures}#${id}`;
