// Text helpers for copy that mixes prose with commands, paths and ports.
// Write `like this` in a string to render it as <code>. Strings are static copy, never user input.

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** HTML for a copy string: escapes text and turns `x` into <code>x</code> and keeps "Apache-2.0" on one line. */
export const rich = (s: string) =>
  escapeHtml(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/Apache-2\.0/g, '<span class="nw">Apache-2.0</span>');

/** Plain text for a copy string (JSON-LD, attributes): drops the backticks. */
export const plain = (s: string) => s.replace(/`/g, "");
