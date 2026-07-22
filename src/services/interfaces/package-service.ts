import type {HolidayPackage,PackageCategory,PromotionalOffer} from "@/types/package";
export interface PackageService { listPackages():Promise<HolidayPackage[]>;getPackage(id:string):Promise<HolidayPackage|undefined>;listCategories():Promise<PackageCategory[]>;listOffers():Promise<PromotionalOffer[]> }
