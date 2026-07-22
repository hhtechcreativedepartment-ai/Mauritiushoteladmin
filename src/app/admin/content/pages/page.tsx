import type { Metadata } from "next";
import { PagesManager } from "@/features/content/pages-manager";
import { mockContentService } from "@/services/mock/mock-content-service";

export const metadata: Metadata = { title: "Pages" };
export default async function PagesPage() { return <PagesManager initialPages={await mockContentService.listPages()}/> }
