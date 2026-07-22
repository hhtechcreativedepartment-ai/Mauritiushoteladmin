import type {Metadata} from "next";import {PackageCategoriesManager} from "@/features/packages/package-aux-managers";import {mockPackageService} from "@/services/mock/mock-package-service";
export const metadata:Metadata={title:"Package categories"};export default async function PackageCategoriesPage(){return <PackageCategoriesManager initial={await mockPackageService.listCategories()}/>}
