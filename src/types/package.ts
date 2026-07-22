export type PackageStatus="draft"|"active"|"inactive"|"scheduled"|"archived";
export type OfferStatus="draft"|"scheduled"|"active"|"expired"|"archived";
export interface PackageCategory { id:string;name:string;slug:string;description:string;status:"active"|"inactive";packageCount:number;order:number }
export interface PackagePrice { id:string;currency:"GBP";amount:number;previousAmount?:number;basis:"per person"|"per package";validFrom:string;validTo:string;occupancy:string }
export interface ItineraryDay { id:string;day:number;title:string;description:string;location:string }
export interface PackageMedia { id:string;type:"image"|"video";name:string;source:string;alt:string;order:number }
export interface HolidayPackage { id:string;title:string;code:string;slug:string;status:PackageStatus;categoryId:string;durationNights:number;summary:string;description:string;hotelIds:string[];roomIds:string[];boardBasis:string;travelFrom:string;travelTo:string;sellFrom:string;sellTo:string;prices:PackagePrice[];itinerary:ItineraryDay[];inclusions:string[];exclusions:string[];terms:string;media:PackageMedia[];featured:boolean;updatedAt:string;updatedBy:string }
export interface PromotionalOffer { id:string;title:string;code:string;status:OfferStatus;badge:string;headline:string;description:string;startDate:string;endDate:string;priority:number;packageIds:string[];hotelIds:string[];terms:string;featured:boolean;updatedAt:string }
