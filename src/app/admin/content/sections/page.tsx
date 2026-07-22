import type { Metadata } from "next";
import { GlobalSectionsManager } from "@/features/content/structure-managers";
import { mockContentService } from "@/services/mock/mock-content-service";
export const metadata:Metadata={title:"Global sections"};
export default async function SectionsPage(){return <GlobalSectionsManager initialSections={await mockContentService.listGlobalSections()}/>}
