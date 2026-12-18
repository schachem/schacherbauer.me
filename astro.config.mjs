import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { access, d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";
import icon from "astro-icon";

export default defineConfig({
	site: "https://schacherbauer.me",
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: "IBM Plex Mono",
			cssVariable: "--font-mono",
			weights: [300, 400, 600, 700],
			fallbacks: ["Courier New", "monospace"],
		},
		{
			provider: fontProviders.google(),
			name: "Caveat",
			cssVariable: "--font-hand",
			weights: [400, 600],
			fallbacks: ["cursive"],
		},
	],
	integrations: [
		react(),
		icon({
			include: {
				lucide: ["mail", "rotate-3d"],
				"simple-icons": ["github", "instagram", "linkedin", "orcid"],
			},
		}),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
			// Cloudflare Access is the admin login in production (passkeys under `astro dev`).
			// CF_ACCESS_AUDIENCE is a Worker secret: the AUD tag of the
			// "schacherbauer.me — EmDash admin" Access app. See cloudflare-access/README.md.
			auth: access({
				teamDomain: "schachem.cloudflareaccess.com",
				audienceEnvVar: "CF_ACCESS_AUDIENCE",
			}),
		}),
	],
	devToolbar: { enabled: false },
});
