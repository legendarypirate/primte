import type { Metadata } from "next";
import LoginView from "@/components/LoginView";

export const metadata: Metadata = { title: "Нэвтрэх" };

export default function LoginPage() {
  return (
    <div data-page="login">
      <LoginView />
    </div>
  );
}
