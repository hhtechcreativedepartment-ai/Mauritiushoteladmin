import type { Metadata } from "next";
import { NavigationManager } from "@/features/content/structure-managers";
import { mockContentService } from "@/services/mock/mock-content-service";
export const metadata:Metadata={title:"Navigation manager"};
export default async function NavigationPage(){return <NavigationManager initialItems={await mockContentService.listNavigation()}/>}
