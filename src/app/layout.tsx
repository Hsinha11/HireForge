import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: "HireForge — early-career tech jobs in India",
  description:
    "Internships and 0–3 year tech roles at Indian startups and product teams, plus hand-picked external openings.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e3a2f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#bf3426",
          colorBackground: "#fbf5e6",
          colorText: "#17150f",
          colorInputBackground: "#f3ead6",
          colorInputText: "#17150f",
          fontFamily: "Barlow, system-ui, sans-serif",
          borderRadius: "0px",
        },
        elements: {
          card: "bg-transparent shadow-none border-0 p-0",
          headerTitle: "hidden",
          headerSubtitle: "hidden",
          footer: "bg-transparent",
          footerAction: "bg-transparent",
          dividerLine: "bg-ink/20",
          dividerText: "text-ink/70",
          socialButtonsBlockButton:
            "border-2 border-ink/30 bg-paper-light text-ink shadow-none",
          formButtonPrimary: "btn-ink shadow-none",
          formFieldInput: "input",
          formFieldLabel: "field-label",
        },
      }}
    >
      <html lang="en">
        <head>
          <link rel="preconnect" href="https://clerk.accounts.dev" />
          <link rel="dns-prefetch" href="https://clerk.accounts.dev" />
        </head>
        <body className="antialiased">{children}</body>
      </html>
    </ClerkProvider>
  );
}
