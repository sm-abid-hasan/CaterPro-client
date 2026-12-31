import "./globals.css";
import { Toaster } from "react-hot-toast";
import ChatWidget from "@/components/layout/ChatWidget";
import GoogleAuthToast from "@/components/auth/GoogleAuthToast";

export const metadata = {
  title: {
    default: "CaterPro - Catering Service Management Platform",
    template: "%s | CaterPro",
  },
  description:
    "Find trusted catering partners, compare fixed-price packages, book your event and pay after the service is delivered.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <ChatWidget />
        <GoogleAuthToast />
        <GoogleAuthToast />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: "10px",
              background: "#0E2B24",
              color: "#fff",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}
