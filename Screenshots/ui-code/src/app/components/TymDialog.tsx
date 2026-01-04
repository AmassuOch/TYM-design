import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";

interface TymDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInsert?: (typstCode: string) => void;
}

export function TymDialog({ open, onOpenChange, onInsert }: TymDialogProps) {
  const [code, setCode] = useState("");
  const [preview, setPreview] = useState("");

  const handleCodeChange = (value: string) => {
    setCode(value);
    // In a real app, this would compile Typst to preview
    // For now, just show the code as preview
    setPreview(value);
  };

  const handleInsert = () => {
    if (onInsert && code) {
      onInsert(code);
    }
    onOpenChange(false);
  };

  const handleCancel = () => {
    setCode("");
    setPreview("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-blue-600 font-bold">t</span>
            TYM
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Code Input */}
          <div className="space-y-2">
            <Label className="text-blue-600 font-medium">Code in Typst</Label>
            <textarea
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              className="w-full h-28 p-3 border border-gray-300 rounded font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Typst code..."
            />
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label className="text-blue-600 font-medium">Preview</Label>
            <div className="w-full h-28 p-3 border border-gray-300 rounded bg-gray-50 font-mono text-sm overflow-auto">
              {preview || <span className="text-gray-400">Preview will appear here...</span>}
            </div>
          </div>
        </div>

        <DialogFooter className="flex justify-end gap-2">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleInsert} disabled={!code}>
            Insert
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
