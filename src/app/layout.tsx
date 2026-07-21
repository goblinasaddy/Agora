import type { Metadata } from "next";
import "./globals.css";
import { MockProvider } from "@/lib/mockStore";

export const metadata: Metadata = {
  title: "Agora | Digital Campus",
  description: "The conversation-first college campus platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('agora_theme') || 'light';
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else if (theme === 'midnight') {
                  document.documentElement.classList.add('theme-midnight');
                } else if (theme === 'ocean') {
                  document.documentElement.classList.add('theme-ocean');
                }
              } catch (_) {}
            `
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <MockProvider>{children}</MockProvider>
      </body>
    </html>
  );
}
