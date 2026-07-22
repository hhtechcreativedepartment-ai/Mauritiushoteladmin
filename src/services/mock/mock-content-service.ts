import { contentPages, footerColumns, globalSections, mediaAssets, navigationEntries } from "@/data/mock/content";
import type { ContentService } from "@/services/interfaces/content-service";

export const mockContentService: ContentService = {
  async listPages() { return structuredClone(contentPages); },
  async getPage(id) { const page = contentPages.find((item) => item.id === id); return page ? structuredClone(page) : undefined; },
  async listMedia() { return structuredClone(mediaAssets); },
  async listNavigation() { return structuredClone(navigationEntries); },
  async listFooter() { return structuredClone(footerColumns); },
  async listGlobalSections() { return structuredClone(globalSections); },
};
