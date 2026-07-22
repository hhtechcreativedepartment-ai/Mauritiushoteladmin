import { AlertTriangle, Inbox, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LoadingState() { return <div className="skeleton-stack" aria-label="Loading content"><span/><span/><span/></div> }
export function EmptyState({ title = "Nothing here yet", description = "New records will appear here when they become available." }) { return <div className="state"><Inbox aria-hidden="true"/><h3>{title}</h3><p>{description}</p><Button variant="outline" size="sm">Explore options</Button></div> }
export function ErrorState() { return <div className="state state--error"><AlertTriangle aria-hidden="true"/><h3>We couldn’t load this view</h3><p>Your work is safe. Check your connection and try again.</p><Button variant="outline" size="sm"><RotateCcw size={15}/>Try again</Button></div> }
