"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Copy, ExternalLink, FilePlus2, MoreHorizontal, Search, Trash2, X } from "lucide-react";
import type { ContentPage, ContentStatus } from "@/types/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ContentContainer } from "@/components/layout/content-container";
import { PageHeader } from "@/components/layout/page-header";
import { Field, Input, Select } from "@/components/forms/form-controls";

export function PagesManager({ initialPages }: { initialPages: ContentPage[] }) {
  const [pages, setPages] = useState(initialPages);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ContentStatus | "all">("all");
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [toast, setToast] = useState("");
  const filtered = useMemo(() => pages.filter((page) => (status === "all" || page.status === status) && `${page.title} ${page.route}`.toLowerCase().includes(query.toLowerCase())), [pages, query, status]);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2600); };
  const createPage = () => { if (!newTitle.trim()) return; const id = `custom-${Date.now()}`; setPages((current) => [...current, { id, title:newTitle.trim(), route:`/${newTitle.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`, template:"Content page", status:"draft", updatedAt:"Just now", updatedBy:"Amira Patel", sections:[], seo:{title:newTitle.trim(),description:"",canonical:"",noIndex:false} }]); setNewTitle(""); setCreating(false); notify("Draft page created"); };
  const duplicate = (page: ContentPage) => { setPages((current) => [...current, {...structuredClone(page),id:`${page.id}-copy-${Date.now()}`,title:`${page.title} copy`,route:`${page.route}-copy`,status:"draft",updatedAt:"Just now"}]); notify("Page duplicated as draft"); };
  return <ContentContainer>
    <PageHeader eyebrow="Website content" title="Pages" description="Manage the exact public pages identified in the Mauritius Hotels website audit." actions={<Button onClick={() => setCreating(true)}><FilePlus2/>Add page</Button>}/>
    <section className="content-summary"><div><strong>{pages.length}</strong><span>Total pages</span></div><div><strong>{pages.filter((p)=>p.status==="published").length}</strong><span>Published</span></div><div><strong>{pages.filter((p)=>p.status==="review").length}</strong><span>In review</span></div><div><strong>{pages.reduce((total,p)=>total+p.sections.length,0)}</strong><span>Audited sections</span></div></section>
    <Card><div className="content-toolbar"><div className="compact-search"><Search/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Search title or route" aria-label="Search pages"/></div><Select aria-label="Filter page status" value={status} onChange={(event)=>setStatus(event.target.value as ContentStatus | "all")}><option value="all">All statuses</option><option value="published">Published</option><option value="review">In review</option><option value="draft">Draft</option></Select><span>{filtered.length} pages</span></div>
      <div className="content-table"><table><thead><tr><th>Page</th><th>Template</th><th>Sections</th><th>Status</th><th>Last updated</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{filtered.map((page)=><tr key={page.id}><td><Link href={`/admin/content/pages/${page.id}`}><strong>{page.title}</strong><span>{page.route}</span></Link></td><td>{page.template}</td><td>{page.sections.length}</td><td><Badge>{page.status === "review" ? "In review" : page.status[0].toUpperCase()+page.status.slice(1)}</Badge></td><td><span>{page.updatedAt}</span><small>by {page.updatedBy}</small></td><td><div className="row-actions"><Link href={`/admin/content/pages/${page.id}`} aria-label={`Edit ${page.title}`}><ExternalLink/></Link><button onClick={()=>duplicate(page)} aria-label={`Duplicate ${page.title}`}><Copy/></button><button onClick={()=>{setPages((current)=>current.filter((item)=>item.id!==page.id));notify("Page removed from this mock session");}} aria-label={`Delete ${page.title}`}><Trash2/></button><button aria-label="More actions"><MoreHorizontal/></button></div></td></tr>)}</tbody></table></div>
      <div className="content-mobile-list">{filtered.map((page)=><article key={page.id}><div><Badge>{page.status === "review" ? "In review" : page.status[0].toUpperCase()+page.status.slice(1)}</Badge><span>{page.sections.length} sections</span></div><Link href={`/admin/content/pages/${page.id}`}>{page.title}</Link><p>{page.route}</p><small>Updated {page.updatedAt} by {page.updatedBy}</small><div><Button size="sm" variant="outline" onClick={()=>duplicate(page)}><Copy/>Duplicate</Button><Link className="mini-link" href={`/admin/content/pages/${page.id}`}>Edit page</Link></div></article>)}</div>
    </Card>
    {creating && <div className="overlay" onMouseDown={(event)=>event.target===event.currentTarget&&setCreating(false)}><section className="dialog" role="dialog" aria-modal="true" aria-labelledby="new-page-title"><div className="dialog__header"><div><p className="eyebrow">New content</p><h2 id="new-page-title">Create a draft page</h2></div><button className="icon-button" onClick={()=>setCreating(false)} aria-label="Close"><X/></button></div><div className="dialog__body form-stack"><Field id="new-title" label="Page title"><Input id="new-title" value={newTitle} onChange={(event)=>setNewTitle(event.target.value)} placeholder="e.g. Island experiences"/></Field><Field id="new-template" label="Template"><Select id="new-template"><option>Content page</option><option>Campaign landing</option><option>Legal page</option></Select></Field></div><div className="dialog__footer"><Button variant="ghost" onClick={()=>setCreating(false)}>Cancel</Button><Button onClick={createPage}>Create draft</Button></div></section></div>}
    {toast && <div className="toast content-toast" role="status"><span>{toast}</span><button onClick={()=>setToast("")} aria-label="Dismiss"><X/></button></div>}
  </ContentContainer>;
}
