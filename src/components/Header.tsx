"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import Button from "./Button";

export default function Header() {
  const router = useRouter();

  async function handleSignOut() {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error("Sign out error", e);
    }
    router.push("/login");
  }

  return (
    <header className="app-header container">
      <div className="left" />

      <div className="center">
        <Link href="/">
          <Image src="/text.png" alt="CheerMeUp" width={180} height={44} className="logo-img"/>
        </Link>
      </div>

      <div className="right">
        <Link href="/profile" className="muted" aria-label="Profile">Profile</Link>
        <Button variant="ghost" className="ml-3" onClick={handleSignOut}>Sign Out</Button>
      </div>
    </header>
  );
}
