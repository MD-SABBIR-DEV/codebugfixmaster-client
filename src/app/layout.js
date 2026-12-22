import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata = { title: "CodeBugFixMaster" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
