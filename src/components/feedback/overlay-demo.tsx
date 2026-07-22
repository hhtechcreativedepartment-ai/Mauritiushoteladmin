"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, PanelRightClose, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/forms/form-controls";

type Overlay = "modal" | "drawer" | "confirm" | null;

export function OverlayDemo() {
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [toast, setToast] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!overlay) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOverlay(null);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [overlay]);

  function notify() {
    setOverlay(null); setToast(true); window.setTimeout(() => setToast(false), 3500);
  }

  return <>
    <div className="button-row">
      <Button variant="outline" onClick={() => setOverlay("modal")}>Open modal</Button>
      <Button variant="outline" onClick={() => setOverlay("drawer")}><PanelRightClose size={16}/>Open drawer</Button>
      <Button variant="danger" onClick={() => setOverlay("confirm")}><Trash2 size={16}/>Confirm action</Button>
      <Button variant="secondary" onClick={() => setToast(true)}>Show toast</Button>
    </div>
    {overlay && <div className="overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOverlay(null)}>
      <section role="dialog" aria-modal="true" aria-labelledby="overlay-title" className={overlay === "drawer" ? "dialog drawer" : "dialog"}>
        <div className="dialog__header"><div><p className="eyebrow">Component preview</p><h2 id="overlay-title">{overlay === "confirm" ? "Archive this item?" : overlay === "drawer" ? "Quick edit drawer" : "Create a saved view"}</h2></div><button ref={closeButton} className="icon-button" aria-label="Close" onClick={() => setOverlay(null)}><X/></button></div>
        {overlay === "confirm" ? <div className="dialog__body"><p>This removes the item from active views. It can be restored later from the archive.</p><div className="impact-box"><strong>1 item affected</strong><span>No linked records will be deleted.</span></div></div> : <div className="dialog__body form-stack"><Field id="view-name" label="Name"><Input id="view-name" placeholder="e.g. Follow-ups due today" /></Field><Field id="visibility" label="Visibility"><Select id="visibility" defaultValue="private"><option value="private">Only me</option><option value="team">My team</option></Select></Field>{overlay === "drawer" && <Field id="notes" label="Internal notes" hint="Visible to admin users only."><Textarea id="notes" rows={4}/></Field>}</div>}
        <div className="dialog__footer"><Button variant="ghost" onClick={() => setOverlay(null)}>Cancel</Button><Button variant={overlay === "confirm" ? "danger" : "primary"} onClick={notify}>{overlay === "confirm" ? "Archive item" : "Save view"}</Button></div>
      </section>
    </div>}
    {toast && <div className="toast" role="status"><CheckCircle2/><div><strong>Changes saved</strong><span>Your frontend preview has been updated.</span></div><button aria-label="Dismiss notification" onClick={() => setToast(false)}><X size={16}/></button></div>}
  </>;
}
