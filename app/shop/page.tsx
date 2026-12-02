import { Suspense } from "react";
import type { Metadata } from "next";
import ShopView from "@/components/shop/ShopView";

export const metadata: Metadata = { title: "Shop — West Kountry Casuals" };

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="h-screen" />}>
      <ShopView />
    </Suspense>
  );
}
