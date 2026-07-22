import type { Amenity, Hotel, HotelCategory, HotelLocation, RoomType } from "@/types/hotel";
export interface HotelService { listHotels():Promise<Hotel[]>; getHotel(id:string):Promise<Hotel|undefined>; listRooms():Promise<RoomType[]>; listCategories():Promise<HotelCategory[]>; listLocations():Promise<HotelLocation[]>; listAmenities():Promise<Amenity[]> }
