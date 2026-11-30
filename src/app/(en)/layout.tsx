import type { Metadata } from "next";
import RootLayout from "@/layouts/RootLayout";
import { localeMetadata } from "@/lib/metadata";
import Navbar from "@/components/UI/Navbar";
import Footer from "@/components/UI/Footer";

export async function generateMetadata(): Promise<Metadata> {
  return localeMetadata("en");
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootLayout locale="en">
      <Navbar />
      <main className="flex-1 pt-12 lg:pt-15">{children}</main>
      <Footer locale="en" />
    </RootLayout>
  );
}
