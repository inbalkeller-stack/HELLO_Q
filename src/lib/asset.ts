/** Prefix a file from /public with the deploy base path (e.g. /HELLO_Q on GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
