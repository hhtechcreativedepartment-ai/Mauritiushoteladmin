export type HotelStatus = "draft" | "active" | "inactive" | "archived";
export type PolicyType = "check-in" | "children" | "cancellation" | "accessibility" | "general";
export type BedType = "King" | "Queen" | "Twin" | "Double" | "Sofa bed";

export interface HotelCategory { id:string; name:string; slug:string; description:string; status:"active"|"inactive"; hotelCount:number }
export interface HotelLocation { id:string; name:string; region:string; coast:"North"|"East"|"South"|"West"; transferMinutes:number; status:"active"|"inactive" }
export interface Amenity { id:string; name:string; group:"Hotel"|"Room"|"Dining"|"Wellness"|"Activities"; description:string; chargeable:boolean; status:"active"|"inactive" }
export interface HotelPolicy { id:string; type:PolicyType; title:string; body:string; effectiveDate:string; reviewDate:string }
export interface GalleryItem { id:string; type:"image"|"video"|"attachment"; name:string; category:string; alt:string; source:string; order:number }
export interface RoomPrice { id:string; label:string; currency:"GBP"; amount:number; basis:"per night"|"per person"; validFrom:string; validTo:string }
export interface RoomType { id:string; hotelId:string; name:string; code:string; description:string; status:"active"|"inactive"; adults:number; children:number; sizeSqm:number; beds:BedType[]; amenityIds:string[]; prices:RoomPrice[] }
export interface Hotel {
  id:string; name:string; slug:string; supplierRef:string; status:HotelStatus; stars:number; locationId:string;
  categoryIds:string[]; amenityIds:string[]; summary:string; description:string; checkIn:string; checkOut:string;
  featured:boolean; sortRank:number; updatedAt:string; updatedBy:string; roomIds:string[]; policies:HotelPolicy[];
  gallery:GalleryItem[]; packageIds:string[];
}
