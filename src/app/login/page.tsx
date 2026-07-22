"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/forms/form-controls";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  return <main className="login-page"><section className="login-brand"><div className="login-brand__content"><Image src="/brand/mauritius-holidays-direct-logo.webp" alt="Mauritius Holidays Direct" width={305} height={72} priority/><p className="eyebrow">Admin workspace</p><h1>Thoughtful tools for exceptional island escapes.</h1><p>Manage the content and operations behind memorable Mauritius holidays from one calm, focused workspace.</p><div className="login-brand__quote"><span>“</span><blockquote>Every detail matters when you’re creating journeys people remember.</blockquote></div></div><div className="island-shape island-shape--one"/><div className="island-shape island-shape--two"/></section>
    <section className="login-panel"><div className="login-card"><div className="login-card__mobile-logo"><Image src="/brand/mauritius-holidays-direct-logo.webp" alt="Mauritius Holidays Direct" width={305} height={72}/></div><p className="eyebrow">Welcome back</p><h2>Sign in to your account</h2><p>Use the preview details below to explore the frontend foundation.</p><form onSubmit={(event) => event.preventDefault()}><label htmlFor="email">Email address</label><div className="input-with-icon"><Mail/><Input id="email" type="email" defaultValue="admin@mauritiusholidaysdirect.co.uk" required/></div><div className="password-label"><label htmlFor="password">Password</label><button type="button">Forgot password?</button></div><div className="input-with-icon"><LockKeyhole/><Input id="password" type={showPassword ? "text" : "password"} defaultValue="preview123" required/><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}><Eye/></button></div><label className="remember"><input type="checkbox" defaultChecked/><span/>Keep me signed in on this device</label><Link href="/admin" className="login-submit">Sign in to workspace <ArrowRight/></Link></form><div className="login-note"><LockKeyhole/><span><strong>Frontend demonstration only</strong>No credentials are transmitted or stored.</span></div></div><footer>© 2026 Mauritius Holidays Direct · Admin preview</footer></section></main>;
}
