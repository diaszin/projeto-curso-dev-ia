"use client";
import dynamic from "next/dynamic";

// Decorativo: carrega fora do bundle inicial (bundle-dynamic-imports)
const Fireworks = dynamic(() => import("./Fireworks"), { ssr: false });

export default function LazyFireworks() {
  return <Fireworks />;
}
