"use client";
import { ErrorState } from "@/components/feedback/states";
import { ContentContainer } from "@/components/layout/content-container";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <ContentContainer><div onClick={reset}><ErrorState/></div></ContentContainer> }
