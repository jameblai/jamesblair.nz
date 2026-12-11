import { Resvg } from "@resvg/resvg-js";
import type { APIRoute } from "astro";
import satori from "satori";

import alloFontDataUrl from "@/assets/allo/AlloVariable.woff2?inline";
import avatarDataUrl from "@/assets/avatar.jpg?inline";
import { site } from "@/lib/site";
import globalCss from "@/styles/global.css?raw";

const width = 1200;
const height = 630;
const avatarSize = 200;

function readOgColorToken(name: "bg" | "fg" | "highlight") {
  const value = globalCss
    .match(new RegExp(`--color-${name}:\\s*([^;]+);`))?.[1]
    ?.trim();
  if (!value) {
    throw new Error(`OG image theme token is missing: --color-${name}`);
  }
  return value;
}

const alloFont = Buffer.from(
  alloFontDataUrl.slice(alloFontDataUrl.indexOf(",") + 1),
  "base64",
);

/** Prerender the homepage social preview using the site's Allo font and color tokens. */
export const GET: APIRoute = async () => {
  const highlightColor = readOgColorToken("highlight");

  const image = {
    type: "div",
    props: {
      style: {
        display: "flex",
        width,
        height,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: readOgColorToken("bg"),
        color: readOgColorToken("fg"),
        fontFamily: "Allo",
      },
      children: {
        type: "div",
        props: {
          style: {
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 56,
            width: width - 256,
          },
          children: [
            {
              type: "div",
              props: {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 24,
                  maxWidth: 660,
                },
                children: [
                  {
                    type: "div",
                    props: {
                      style: {
                        fontSize: 80,
                        fontWeight: 700,
                        lineHeight: 1.1,
                        padding: "8px 20px",
                        borderRadius: 16,
                        backgroundColor: highlightColor,
                      },
                      children: site.title,
                    },
                  },
                  {
                    type: "div",
                    props: {
                      style: { fontSize: 36, lineHeight: 1.4 },
                      children: site.description,
                    },
                  },
                ],
              },
            },
            {
              type: "img",
              props: {
                src: avatarDataUrl,
                width: avatarSize,
                height: avatarSize,
                style: {
                  borderRadius: 9999,
                  objectFit: "cover",
                  flexShrink: 0,
                  border: `6px solid ${highlightColor}`,
                },
              },
            },
          ],
        },
      },
    },
  };

  const svg = await satori(image, {
    width,
    height,
    fonts: [{ name: "Allo", data: alloFont, weight: 400, style: "normal" }],
  });

  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), {
    headers: { "Content-Type": "image/png" },
  });
};
