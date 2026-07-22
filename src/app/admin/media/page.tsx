import type { Metadata } from "next";
import { MediaLibrary } from "@/features/content/structure-managers";
import { mockContentService } from "@/services/mock/mock-content-service";
export const metadata:Metadata={title:"Media library"};
export default async function MediaPage(){return <MediaLibrary initialAssets={await mockContentService.listMedia()}/>}
