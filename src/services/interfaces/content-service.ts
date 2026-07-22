import type { ContentPage, FooterColumn, GlobalSection, MediaAsset, NavigationEntry } from "@/types/content";

export interface ContentService {
  listPages(): Promise<ContentPage[]>;
  getPage(id: string): Promise<ContentPage | undefined>;
  listMedia(): Promise<MediaAsset[]>;
  listNavigation(): Promise<NavigationEntry[]>;
  listFooter(): Promise<FooterColumn[]>;
  listGlobalSections(): Promise<GlobalSection[]>;
}
