import type {Metadata} from "next";import {LocationsManager} from "@/features/hotels/taxonomy-managers";import {mockHotelService} from "@/services/mock/mock-hotel-service";
export const metadata:Metadata={title:"Hotel locations"};export default async function LocationsPage(){return <LocationsManager initial={await mockHotelService.listLocations()}/>}
