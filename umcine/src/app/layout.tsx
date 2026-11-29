import type { ReactNode } from "react";
import Providers from "./providers";
import Footer from "../components/layout/footer";
import Header from "../components/layout/header";
import "../index.css";
import "../App.css";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}