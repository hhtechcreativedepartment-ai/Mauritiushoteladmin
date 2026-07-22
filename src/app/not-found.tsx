import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() { return <main className="not-found"><Image src="/brand/mauritius-holidays-direct-logo.webp" alt="Mauritius Holidays Direct" width={305} height={72}/><div className="not-found__mark"><Compass/><span>404</span></div><p className="eyebrow">Lost at sea</p><h1>This page has drifted away</h1><p>The admin page you’re looking for doesn’t exist or may have moved.</p><Link href="/admin"><ArrowLeft/>Return to dashboard</Link></main> }
