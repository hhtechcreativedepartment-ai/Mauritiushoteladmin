import type { Metadata } from "next";
import { PageEditor } from "@/features/content/page-editor";
import { mockContentService } from "@/services/mock/mock-content-service";
import type { ContentPage } from "@/types/content";

type Props={params:Promise<{id:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {id}=await params;const page=await mockContentService.getPage(id);return{title:page?`Edit ${page.title}`:"New page"}}
export default async function ContentPageEditor({params}:Props){const {id}=await params;const existing=await mockContentService.getPage(id);const page:ContentPage=existing??{id,title:"New content page",route:"/new-page",template:"Content page",status:"draft",updatedAt:"Just now",updatedBy:"Amira Patel",sections:[],seo:{title:"New content page",description:"",canonical:"",noIndex:false}};return <PageEditor initialPage={page} media={await mockContentService.listMedia()}/>}
