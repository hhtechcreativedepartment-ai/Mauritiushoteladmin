import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { allNavigationItems, routeMeta } from "@/data/mock/navigation";
import { ModulePlaceholder } from "@/features/placeholders/module-placeholder";

type Props = { params: Promise<{ slug: string[] }> };

function resolveRoute(slug: string[]) {
  const path = `/admin/${slug.join("/")}`;
  const navigationItem = allNavigationItems.find((item) => item.href === path);
  const base = routeMeta[slug[0]] ?? { title: slug.at(-1)?.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) ?? "Admin module", description: "A prepared workspace for the Mauritius Hotels admin panel.", icon: Building2 };
  return { ...base, title: navigationItem?.label ?? base.title };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; return { title: resolveRoute(slug).title }; }

export default async function AdminModulePage({ params }: Props) {
  const { slug } = await params;
  const meta = resolveRoute(slug);
  return <ModulePlaceholder {...meta} isCreate={slug.at(-1) === "new"}/>;
}
