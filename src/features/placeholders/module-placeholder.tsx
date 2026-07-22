import { ArrowRight, CheckCircle2, Filter, Plus, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checklist, Field, Input, Select } from "@/components/forms/form-controls";
import { ContentContainer } from "@/components/layout/content-container";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState, ErrorState, LoadingState } from "@/components/feedback/states";
import { OverlayDemo } from "@/components/feedback/overlay-demo";

export function ModulePlaceholder({ title, description, icon: Icon, isCreate = false }: { title: string; description: string; icon: LucideIcon; isCreate?: boolean }) {
  return <ContentContainer><PageHeader eyebrow={isCreate ? "New record" : "Admin module"} title={isCreate ? `Add ${title.replace(/^All /, "")}` : title} description={description} actions={<><Button variant="outline"><Filter size={17}/>Filters</Button><Button><Plus size={17}/>{isCreate ? "Save draft" : "Add new"}</Button></>}/>
    <Card className="placeholder-hero"><CardContent><span><Icon/></span><div><Badge>Phase 1 foundation</Badge><h2>{isCreate ? "Frontend form foundation" : `${title} workspace is ready`}</h2><p>This route is prepared with the shared admin shell, responsive spacing, and typed frontend patterns. Domain CRUD and integrations will be added in a later phase.</p><div className="readiness"><span><CheckCircle2/>Responsive route</span><span><CheckCircle2/>Shared components</span><span><CheckCircle2/>Mock-service ready</span></div></div></CardContent></Card>
    <div className="showcase-grid"><Card><CardHeader><div><h2>Form controls</h2><p>Reusable labelled inputs and controlled choices</p></div></CardHeader><CardContent className="form-stack"><Field id="sample-title" label="Title" hint="Use a clear, customer-facing name."><Input id="sample-title" placeholder="Enter a title"/></Field><Field id="sample-status" label="Status"><Select id="sample-status" defaultValue="draft"><option value="draft">Draft</option><option value="review">In review</option><option value="published">Published</option></Select></Field><Checklist legend="Visibility" options={["Website", "Featured content", "Internal preview"]}/><Button>Save changes <ArrowRight size={16}/></Button></CardContent></Card>
      <Card><CardHeader><div><h2>Component states</h2><p>Predictable feedback across every module</p></div></CardHeader><CardContent><div className="state-tabs"><span>Loading</span><span>Empty</span><span>Error</span></div><LoadingState/><div className="state-mini-grid"><EmptyState title="No results" description="Try adjusting your filters."/><ErrorState/></div></CardContent></Card></div>
    <Card><CardHeader><div><h2>Overlays and notifications</h2><p>Accessible patterns for focused actions and quick edits</p></div></CardHeader><CardContent><OverlayDemo/></CardContent></Card>
    <Card><CardHeader><div><h2>Responsive list pattern</h2><p>Table controls collapse cleanly for smaller screens</p></div></CardHeader><div className="table-toolbar"><div className="compact-search"><Search/><input aria-label="Search sample records" placeholder="Search records"/></div><Button variant="outline" size="sm"><Filter size={15}/>Filter</Button></div><div className="sample-list"><div><strong>Example record</strong><span>Updated 12 minutes ago</span><Badge>Draft</Badge></div><div><strong>Published example</strong><span>Updated yesterday</span><Badge>Confirmed</Badge></div></div></Card>
  </ContentContainer>;
}
