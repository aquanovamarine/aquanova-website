// Layout classes shared by the navbar and the pages.

// Side margin on wide screens; it grows with the window, like the site's footer.
export const wideMargin = "lg:px-[5%]";
export const container = `w-full px-6 ${wideMargin}`;

// On very wide windows (large monitors, or a browser zoomed out) everything grows in steps,
// so text and images stay readable instead of shrinking into a small block.
export const pageScale =
  "min-[1920px]:[zoom:1.15] min-[2560px]:[zoom:1.45] min-[3200px]:[zoom:1.8] min-[3840px]:[zoom:2.2] min-[5120px]:[zoom:2.9] min-[6400px]:[zoom:3.7]";

// The blue of every "Talk to Sales" button.
export const salesColours = "bg-[#1B5E82] text-white hover:bg-[#144A68]";

export const focusRing =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#31C4F5]";
