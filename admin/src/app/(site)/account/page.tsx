import type { Metadata } from "next";
import AccountView from "@/components/web/AccountView";

export const metadata: Metadata = { title: "Миний бүртгэл", robots: { index: false } };

export default function AccountPage() {
  return (
    <div data-page="account">
      <AccountView />
    </div>
  );
}
