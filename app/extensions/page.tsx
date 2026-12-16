import { Metadata, Viewport } from "next";
import ExtensionsContent from "./ExtensionsContent";

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: "Extensions",
  description:
    "Write ZBR commands with full editor support. Syntax highlighting, snippets, and smart completions across your favorite IDEs.",
  openGraph: {
    title: "ZBR Extensions",
    description:
      "Write ZBR commands with full editor support. Syntax highlighting, snippets, and smart completions across your favorite IDEs.",
    url: "https://zbrlang.tech/extensions",
    siteName: "ZBRLang",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/zbr-winter.png" }],
  },
  twitter: {
    card: "summary",
  },
};

export default function ExtensionsPage() {
  return <ExtensionsContent />;
}
