"use client";

import { useState } from "react";
import { Pixel } from "@/components/icons/Pixel";
import HeroNotebook from "@/components/hero/HeroNotebook";
import ToolsNetwork from "@/components/panels/ToolsNetwork";
import { TOOLS } from "@/content/site";

export default function ToolDemo() {
  const [notebook, setNotebook] = useState(true);
  const [open, setOpen] = useState(false);
  return (
    <details className="tools" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary id="statement-2">What skills and tools will I use?<Pixel name="plus" /></summary>
      <div>
        <p className="body-copy">{TOOLS.sub}</p>
        {open && (
          <div className="tool-demo">
            <div role="group" aria-label="Data science visualization">
              <button aria-pressed={notebook} onClick={() => setNotebook(true)}>Summit notebook</button>
              <button aria-pressed={!notebook} onClick={() => setNotebook(false)}>Tool network</button>
            </div>
            <div className="tool-map">
              {notebook ? <HeroNotebook /> : <ToolsNetwork />}
            </div>
          </div>
        )}
      </div>
    </details>
  );
}
