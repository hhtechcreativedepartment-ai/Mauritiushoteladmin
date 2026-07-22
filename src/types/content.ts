export type ContentStatus = "draft" | "review" | "changes-requested" | "approved" | "scheduled" | "published" | "unpublished" | "archived";
export type SectionKind = "hero" | "text" | "cards" | "hotel-grid" | "reviews" | "form" | "legal" | "cta" | "gallery" | "facts";
export type MediaKind = "image" | "video" | "document";

export interface SeoFields { title: string; description: string; canonical: string; noIndex: boolean }
export interface ContentSection {
  id: string; name: string; type: SectionKind; eyebrow: string; heading: string; body: string;
  mediaId?: string; videoUrl?: string; attachmentId?: string; buttonLabel?: string; buttonUrl?: string;
  enabled: boolean; order: number;
  items?: ContentItem[]; settings?: Record<string,string|number|boolean>;
}
export interface ContentItem { id:string; title:string; subtitle:string; body:string; value?:string; mediaId?:string; relationId?:string; link?:string; enabled:boolean }
export interface ContentPage {
  id: string; title: string; route: string; template: string; status: ContentStatus;
  updatedAt: string; updatedBy: string; sections: ContentSection[]; seo: SeoFields;
}
export interface ContentVersion { id:string; pageId:string; version:number; summary:string; editedBy:string; editedAt:string; snapshot:ContentPage; current:boolean }
export interface MediaAsset {
  id: string; name: string; kind: MediaKind; src?: string; size: string; dimensions?: string;
  alt: string; rights: "approved" | "review" | "expiring"; usage: number; updatedAt: string;
}
export interface NavigationEntry { id: string; label: string; destination: string; parent?: string; enabled: boolean; order: number }
export interface FooterColumn { id: string; title: string; enabled: boolean; order: number; links: Array<{ id: string; label: string; destination: string }> }
export interface GlobalSection { id: string; name: string; placement: string; description: string; enabled: boolean; status: ContentStatus }
