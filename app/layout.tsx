import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "RiftGram",
  description: "Telegram-клиент для Android с режимом призрака, историей правок и плагинами с разрешениями.",
  icons: { icon: "/mark.svg" },
};
export const viewport: Viewport = { themeColor: "#08090b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className={onest.className}>{children}</body>
    </html>
  );
}
