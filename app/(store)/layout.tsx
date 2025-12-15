import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Store",
  description: "Online store",
};

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <h1 className="text-xl font-bold text-gray-900">Store Name</h1>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}