// @ts-check
import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";

import sanity from "@sanity/astro";

// https://astro.build/config
export default defineConfig({ integrations: [preact(), sanity()] });