import type { Metadata } from "next";
import { FooterManager } from "@/features/content/structure-managers";
import { mockContentService } from "@/services/mock/mock-content-service";
export const metadata:Metadata={title:"Footer manager"};
export default async function FooterPage(){return <FooterManager initialColumns={await mockContentService.listFooter()}/>}
