import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata = { title: "Posts App", description: "Auth + CRUD with DaisyUI" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body className="min-h-screen">
        <NavBar />
        <main className="container mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
