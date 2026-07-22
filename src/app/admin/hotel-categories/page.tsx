import type {Metadata} from "next";import {CategoriesManager} from "@/features/hotels/taxonomy-managers";import {mockHotelService} from "@/services/mock/mock-hotel-service";
export const metadata:Metadata={title:"Hotel categories"};export default async function CategoriesPage(){return <CategoriesManager initial={await mockHotelService.listCategories()}/>}
