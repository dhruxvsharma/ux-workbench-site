// Set this at build time when the live product destination is available.
// Until then, every primary practice action opens the functional website demo.
export const practiceHref = process.env.NEXT_PUBLIC_PRODUCT_URL || '/demo/';
