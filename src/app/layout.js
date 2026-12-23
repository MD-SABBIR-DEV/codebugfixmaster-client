import { ThemeProvider } from "next-themes";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";

export const metadata = { title: "CodeBugFixMaster" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
         <AuthProvider><Navbar />{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
