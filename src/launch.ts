// Values the v2 design left as placeholders. Fill these in before launch.
export const LAUNCH = {
  stars: "[STARS]", // GitHub star count shown in the header
  version: "[VERSION]", // current Kaarrot Dev release, e.g. "v1.0.0"
  laragonCheckedOn: "[DATE]", // date the Laragon / Herd Pro comparison was checked
};

// Open "[Confirm: …]" notes from the design show in `astro dev` (so pages match the board)
// and in builds made with PUBLIC_SHOW_CONFIRM=1. Normal production builds leave them out.
export const SHOW_CONFIRM = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_CONFIRM === "1";
