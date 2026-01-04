import { useState } from "react";
import SideMenu from "./SideMenu";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 20,
          left: 20,
          fontSize: 26,
          cursor: "pointer",
          zIndex: 1000
        }}
        onClick={() => setOpen(!open)}
      >
        ☰
      </div>

      {open && <SideMenu close={() => setOpen(false)} />}
    </>
  );
}
