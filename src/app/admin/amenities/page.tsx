import type {Metadata} from "next";import {AmenitiesManager} from "@/features/hotels/taxonomy-managers";import {mockHotelService} from "@/services/mock/mock-hotel-service";
export const metadata:Metadata={title:"Amenities"};export default async function AmenitiesPage(){return <AmenitiesManager initial={await mockHotelService.listAmenities()}/>}
