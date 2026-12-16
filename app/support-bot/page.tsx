import { Metadata, Viewport } from "next";
import SupportBotContent from "./SupportBotContent";

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: "Support Bot",
  description:
    "Official Discord support bot for ZBR scripting language.",
  openGraph: {
    title: "ZBR Support Bot",
    description:
      "Official Discord support bot for ZBR scripting language.",
    url: "https://zbrlang.tech/support-bot",
    siteName: "ZBRLang",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/zbr-winter.png" }],
  },
  twitter: {
    card: "summary",
  },
};

export default function SupportBotPage() {
  return <SupportBotContent />;
}
