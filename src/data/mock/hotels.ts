import type { Amenity, GalleryItem, Hotel, HotelCategory, HotelLocation, HotelPolicy, RoomType } from "@/types/hotel";

export const hotelCategories:HotelCategory[]=[
  {id:"cat-all-inclusive",name:"All Inclusive",slug:"all-inclusive",description:"Audited holiday category relationship.",status:"active",hotelCount:4},
  {id:"cat-honeymoon",name:"Honeymoon",slug:"honeymoon",description:"Romantic holiday category relationship.",status:"active",hotelCount:5},
  {id:"cat-family",name:"Family",slug:"family",description:"Family holiday category relationship.",status:"active",hotelCount:6},
  {id:"cat-wedding",name:"Wedding",slug:"wedding",description:"Wedding holiday category relationship.",status:"active",hotelCount:1},
  {id:"cat-golf",name:"Golf",slug:"golf",description:"Golf holiday category relationship.",status:"active",hotelCount:3},
  {id:"cat-twin-centre",name:"Twin Centre",slug:"twin-centre",description:"Currently has no audited hotel relationships.",status:"inactive",hotelCount:0},
];
export const hotelLocations:HotelLocation[]=[
  {id:"loc-grand-baie",name:"Grand Baie",region:"Rivière du Rempart",coast:"North",transferMinutes:65,status:"active"},
  {id:"loc-belle-mare",name:"Belle Mare",region:"Flacq",coast:"East",transferMinutes:55,status:"active"},
  {id:"loc-balaclava",name:"Balaclava",region:"Pamplemousses",coast:"North",transferMinutes:60,status:"active"},
  {id:"loc-bel-ombre",name:"Bel Ombre",region:"Savanne",coast:"South",transferMinutes:50,status:"active"},
  {id:"loc-trou-deau-douce",name:"Trou d’Eau Douce",region:"Flacq",coast:"East",transferMinutes:55,status:"active"},
];
export const amenities:Amenity[]=[
  {id:"amenity-pool",name:"Swimming pool",group:"Hotel",description:"Outdoor guest swimming facilities.",chargeable:false,status:"active"},
  {id:"amenity-beach",name:"Beach access",group:"Hotel",description:"Direct or managed beach access.",chargeable:false,status:"active"},
  {id:"amenity-wifi",name:"Wi-Fi",group:"Room",description:"Guest internet access.",chargeable:false,status:"active"},
  {id:"amenity-ac",name:"Air conditioning",group:"Room",description:"In-room climate control.",chargeable:false,status:"active"},
  {id:"amenity-spa",name:"Spa",group:"Wellness",description:"Wellness and treatment facilities.",chargeable:true,status:"active"},
  {id:"amenity-golf",name:"Golf access",group:"Activities",description:"On-site or partner golf access.",chargeable:true,status:"active"},
  {id:"amenity-kids",name:"Kids club",group:"Activities",description:"Supervised children’s activities.",chargeable:false,status:"active"},
  {id:"amenity-restaurants",name:"Multiple restaurants",group:"Dining",description:"More than one dining venue.",chargeable:false,status:"active"},
  {id:"amenity-minibar",name:"Minibar",group:"Room",description:"In-room refreshments subject to board basis.",chargeable:true,status:"active"},
];
const policies=(prefix:string):HotelPolicy[]=>[
  {id:`${prefix}-policy-checkin`,type:"check-in",title:"Check-in and check-out",body:"Demonstration policy content pending supplier approval.",effectiveDate:"01 Jul 2026",reviewDate:"01 Oct 2026"},
  {id:`${prefix}-policy-child`,type:"children",title:"Children and occupancy",body:"Room-specific occupancy rules must be supplier verified.",effectiveDate:"01 Jul 2026",reviewDate:"01 Oct 2026"},
  {id:`${prefix}-policy-cancel`,type:"cancellation",title:"Cancellation terms",body:"Package and supplier terms apply; this is mock admin content only.",effectiveDate:"01 Jul 2026",reviewDate:"01 Sep 2026"},
];
const gallery=(prefix:string):GalleryItem[]=>[
  {id:`${prefix}-gallery-1`,type:"image",name:"Hotel exterior",category:"Exterior",alt:"Hotel exterior image awaiting approved media",source:"Mock media reference",order:1},
  {id:`${prefix}-gallery-2`,type:"image",name:"Guest room",category:"Rooms",alt:"Guest room image awaiting approved media",source:"Mock media reference",order:2},
  {id:`${prefix}-video`,type:"video",name:"Hotel overview video",category:"Video",alt:"Hotel overview video",source:"https://example.invalid/video",order:3},
  {id:`${prefix}-facts`,type:"attachment",name:"Supplier factsheet.pdf",category:"Documents",alt:"Supplier factsheet",source:"Mock attachment",order:4},
];
const hotelDefs:Array<[string,string,string,string,number,string,string[],"active"|"draft"|"inactive"]>=[
  ["veranda-grand-baie","Veranda Grand Baie","MHD-VGB","loc-grand-baie",4,"cat-all-inclusive",["cat-honeymoon","cat-family"],"active"],
  ["long-beach","Long Beach Mauritius","MHD-LBM","loc-belle-mare",5,"cat-family",["cat-golf","cat-honeymoon"],"active"],
  ["lux-belle-mare","LUX* Belle Mare","MHD-LUXBM","loc-belle-mare",5,"cat-honeymoon",["cat-family"],"active"],
  ["maritim-resort-spa","Maritim Resort & Spa","MHD-MAR","loc-balaclava",5,"cat-all-inclusive",["cat-family"],"active"],
  ["heritage-awali","Heritage Awali Golf & Spa","MHD-HAW","loc-bel-ombre",5,"cat-all-inclusive",["cat-golf","cat-family"],"active"],
  ["the-residence","The Residence Mauritius","MHD-RES","loc-belle-mare",5,"cat-honeymoon",[],"active"],
  ["intercontinental","InterContinental Mauritius Resort","MHD-ICM","loc-balaclava",5,"cat-family",["cat-all-inclusive"],"draft"],
  ["constance-belle-mare","Constance Belle Mare Plage","MHD-CBMP","loc-belle-mare",5,"cat-golf",["cat-honeymoon"],"active"],
  ["shangri-la-le-touessrok","Shangri-La Le Touessrok","MHD-SLLT","loc-trou-deau-douce",5,"cat-honeymoon",["cat-golf"],"active"],
  ["one-and-only-le-saint-geran","One&Only Le Saint Géran","MHD-OOSG","loc-belle-mare",5,"cat-honeymoon",["cat-family"],"inactive"],
];
export const rooms:RoomType[]=hotelDefs.flatMap(([id,name],hotelIndex)=>[
  {id:`${id}-deluxe`,hotelId:id,name:"Deluxe Room",code:`${id.slice(0,3).toUpperCase()}-DLX`,description:`Mock ${name} room content pending supplier verification.`,status:"active",adults:2,children:1,sizeSqm:42,beds:["King"],amenityIds:["amenity-wifi","amenity-ac","amenity-minibar"],prices:[{id:`${id}-price-1`,label:"Summer guide price",currency:"GBP",amount:185+hotelIndex*20,basis:"per night",validFrom:"01 Sep 2026",validTo:"30 Nov 2026"}]},
  {id:`${id}-family`,hotelId:id,name:"Family Suite",code:`${id.slice(0,3).toUpperCase()}-FAM`,description:"Mock family room configuration for frontend workflow testing.",status:hotelIndex%3===0?"inactive":"active",adults:2,children:2,sizeSqm:58,beds:["King","Sofa bed"],amenityIds:["amenity-wifi","amenity-ac"],prices:[{id:`${id}-price-2`,label:"Family guide price",currency:"GBP",amount:265+hotelIndex*20,basis:"per night",validFrom:"01 Sep 2026",validTo:"30 Nov 2026"}]},
]);
export const hotels:Hotel[]=hotelDefs.map(([id,name,supplierRef,locationId,stars,primaryCategory,otherCategories,status],index)=>({
  id,name,slug:id,supplierRef,status,stars,locationId,categoryIds:[primaryCategory,...otherCategories],amenityIds:["amenity-pool","amenity-beach","amenity-wifi","amenity-spa","amenity-restaurants"],summary:`Audited customer-website hotel record for ${name}.`,description:"Structured mock overview for the admin workflow. Detailed supplier facts, facilities, dining, wellness and pricing require approval before publication.",checkIn:"14:00",checkOut:"11:00",featured:index<4,sortRank:index+1,updatedAt:index<3?"22 Jul 2026":"18 Jul 2026",updatedBy:index%2?"Amira Patel":"Maya Shah",roomIds:[`${id}-deluxe`,`${id}-family`],policies:policies(id),gallery:gallery(id),packageIds:index%2?["pkg-honeymoon-7n"]:["pkg-island-escape","pkg-family-10n"],
}));
