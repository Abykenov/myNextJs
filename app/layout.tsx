
import "./globals.css";
import "./profile.css";

import Header from "./Components/Header";
import type { ReactNode } from "react";

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Header title="My Website" />
        {children}
      </body>
    </html>
  );
}
