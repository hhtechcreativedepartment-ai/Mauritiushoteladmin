import type {ContentStatus} from "@/types/content";
export const contentTransitions:Record<ContentStatus,ContentStatus[]>={draft:["review","archived"],review:["changes-requested","approved"],"changes-requested":["draft","review"],approved:["scheduled","published","draft"],scheduled:["published","unpublished"],published:["unpublished","archived"],unpublished:["draft","published","archived"],archived:["draft"]};
export function canTransition(from:ContentStatus,to:ContentStatus){return contentTransitions[from].includes(to)}
