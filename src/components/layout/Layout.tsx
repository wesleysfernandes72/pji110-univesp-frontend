import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

interface Props {
  children: ReactNode;
}

export function Layout({ children }: Props) {
  return (
    <div className="d-flex">
      <Sidebar />

      <div
        className="flex-grow-1 p-4"
        style={{
          backgroundColor: "#f5f6fa",
          minHeight: "100vh"
        }}
      >
        {children}
      </div>
    </div>
  );
}