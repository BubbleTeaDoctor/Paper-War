import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "纸上军阵",
  description:
    "在笔记本上购买、布置纸片军团，然后观察他们自动进行一场有真实碰撞与弹道的战斗。",
  icons: {
    icon: "/assets/tokens/sword-shield.png",
    shortcut: "/assets/tokens/sword-shield.png",
  },
  openGraph: {
    title: "纸上军阵",
    description: "一个写在旧本子上的自动战争游戏。",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
