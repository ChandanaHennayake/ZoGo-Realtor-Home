import type { Metadata } from "next";
import { HomePage } from "./components/home/HomePage";

export const metadata: Metadata = {
  title: { absolute: "ZoGo Realtor — Find. Buy. Live." },
};

export default function Page() {
  return <HomePage />;
}
