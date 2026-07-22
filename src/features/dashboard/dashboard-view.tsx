import Link from "next/link";
import { ArrowRight, CalendarClock, ChevronRight, Filter, Plus, Search, TrendingDown, TrendingUp } from "lucide-react";
import type { DashboardSnapshot } from "@/types/dashboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { EnquiryTable } from "@/components/tables/enquiry-table";
import { PageHeader } from "@/components/layout/page-header";
import { ContentContainer } from "@/components/layout/content-container";

export function DashboardView({ snapshot }: { snapshot: DashboardSnapshot }) {
  return <ContentContainer>
    <PageHeader eyebrow="Wednesday, 22 July" title="Good afternoon, Amira" description="Here’s what needs your attention across Mauritius Hotels today." actions={<><Button variant="outline"><CalendarClock size={17}/>View calendar</Button><Button><Plus size={17}/>New enquiry</Button></>}/>
    <section className="metric-grid" aria-label="Overview metrics">{snapshot.metrics.map((metric) => <Card className="metric-card" key={metric.id}><CardContent><div><span>{metric.label}</span><strong>{metric.value}</strong></div><span className={`metric-change metric-change--${metric.trend}`}>{metric.trend === "up" ? <TrendingUp/> : metric.trend === "down" ? <TrendingDown/> : null}{metric.change}</span></CardContent></Card>)}</section>
    <div className="dashboard-grid">
      <Card className="dashboard-enquiries"><CardHeader><div><h2>Recent enquiries</h2><p>Latest customer requests needing review</p></div><Link href="/admin/enquiries">View all <ArrowRight/></Link></CardHeader><div className="table-toolbar"><div className="compact-search"><Search/><input aria-label="Search enquiries" placeholder="Search enquiries"/></div><Button variant="outline" size="sm"><Filter size={15}/>Filter</Button></div><EnquiryTable rows={snapshot.enquiries}/><div className="table-footer"><span>Showing 4 of 24 enquiries</span><div><Button variant="ghost" size="sm" disabled>Previous</Button><Button variant="outline" size="sm">Next</Button></div></div></Card>
      <div className="dashboard-side">
        <Card><CardHeader><div><h2>Recent activity</h2><p>Live operational overview</p></div></CardHeader><CardContent className="activity-list">{snapshot.activities.map((activity) => <div className="activity-item" key={activity.id}><span className={`activity-mark activity-mark--${activity.tone}`}/><div><strong>{activity.title}</strong><p>{activity.detail}</p><small>{activity.time}</small></div></div>)}</CardContent><Link className="card-link" href="/admin/settings/activity">Open activity log <ChevronRight/></Link></Card>
        <Card className="priority-card"><CardContent><span className="priority-card__icon"><CalendarClock/></span><div><p className="eyebrow">Today’s priority</p><h2>9 follow-ups due</h2><p>Three enquiries are marked high priority and need a response before 4:00 PM.</p><Link href="/admin/enquiries">Review follow-ups <ArrowRight/></Link></div></CardContent></Card>
      </div>
    </div>
  </ContentContainer>;
}
