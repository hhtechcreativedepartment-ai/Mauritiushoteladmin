import { MoreHorizontal } from "lucide-react";
import type { EnquiryRow } from "@/types/dashboard";
import { Badge } from "@/components/ui/badge";

export function EnquiryTable({ rows }: { rows: EnquiryRow[] }) {
  return <>
    <div className="table-wrap">
      <table><thead><tr><th scope="col"><span className="sr-only">Select</span></th><th scope="col">Reference</th><th scope="col">Customer</th><th scope="col">Interest</th><th scope="col">Travel date</th><th scope="col">Owner</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
      <tbody>{rows.map((row) => <tr key={row.id}><td><input type="checkbox" aria-label={`Select ${row.id}`}/></td><td><strong>{row.id}</strong></td><td>{row.customer}</td><td>{row.interest}</td><td>{row.travelDate}</td><td><span className="avatar avatar--small">{row.owner[0]}</span>{row.owner}</td><td><Badge>{row.status}</Badge></td><td><button className="icon-button" aria-label={`Actions for ${row.id}`}><MoreHorizontal/></button></td></tr>)}</tbody></table>
    </div>
    <div className="mobile-records">{rows.map((row) => <article className="mobile-record" key={row.id}><div><strong>{row.id}</strong><Badge>{row.status}</Badge></div><h3>{row.customer}</h3><p>{row.interest}</p><dl><div><dt>Travel</dt><dd>{row.travelDate}</dd></div><div><dt>Owner</dt><dd>{row.owner}</dd></div></dl></article>)}</div>
  </>;
}
