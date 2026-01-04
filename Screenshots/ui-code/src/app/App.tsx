import { useState } from "react";
import { LatexEditor } from "./components/LatexEditor";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
      <LatexEditor />
    </div>
  );
}