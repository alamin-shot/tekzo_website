import type { Metadata } from "next";

/** Favicons: the company icon from settings, or the bundled ones. */
export const siteIcons = (companyIcon: string | undefined): Metadata["icons"] => ({
  icon: companyIcon
    ? [
        {
          url: companyIcon,
          type: "image/png",
        },
      ]
    : [
        { url: "/favicon.ico" },
        {
          url: "/favicon-16x16.png",
          sizes: "16x16",
          type: "image/png",
        },
        {
          url: "/favicon-32x32.png",
          sizes: "32x32",
          type: "image/png",
        },
      ],

  apple: [
    {
      url: companyIcon || "/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
    },
  ],
});
