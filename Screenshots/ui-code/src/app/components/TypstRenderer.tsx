import { useEffect, useState, useRef, useCallback } from "react";

// Store the typst instance in window to persist across HMR
declare global {
  interface Window {
    __typstInstance?: any;
    __typstInitPromise?: Promise<any>;
  }
}

// Initialize typst.ts with WASM modules
async function initTypst() {
  // Return existing instance if available
  if (window.__typstInstance) {
    return window.__typstInstance;
  }
  
  // Return existing initialization promise if in progress
  if (window.__typstInitPromise) {
    return window.__typstInitPromise;
  }
  
  window.__typstInitPromise = (async () => {
    try {
      // Import the typst.ts library
      const typstModule = await import("@myriaddreamin/typst.ts");
      const $typst = typstModule.$typst;
      
      // Only configure if not already initialized
      // The library will throw if we try to set options after initialization
      try {
        $typst.setCompilerInitOptions({
          getModule: () => 
            "https://cdn.jsdelivr.net/npm/@myriaddreamin/typst-ts-web-compiler/pkg/typst_ts_web_compiler_bg.wasm",
        });
        $typst.setRendererInitOptions({
          getModule: () => 
            "https://cdn.jsdelivr.net/npm/@myriaddreamin/typst-ts-renderer/pkg/typst_ts_renderer_bg.wasm",
        });
      } catch (e) {
        // Options already set, that's fine - compiler was already initialized
        console.log("Typst compiler already configured, reusing existing instance");
      }
      
      window.__typstInstance = $typst;
      return $typst;
    } catch (error) {
      console.error("Failed to initialize Typst:", error);
      window.__typstInitPromise = undefined;
      throw error;
    }
  })();

  return window.__typstInitPromise;
}

interface TypstRendererProps {
  code: string;
  displayMode?: boolean;
  foregroundColor?: string;
  backgroundColor?: string;
  fontSize?: number;
  onError?: (error: string) => void;
  onSuccess?: () => void;
  className?: string;
}

export function TypstRenderer({
  code,
  displayMode = true,
  foregroundColor = "#000000",
  backgroundColor = "transparent",
  fontSize = 12,
  onError,
  onSuccess,
  className = "",
}: TypstRendererProps) {
  const [svg, setSvg] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const renderTimeoutRef = useRef<number | null>(null);

  const renderTypst = useCallback(async (typstCode: string) => {
    if (!typstCode.trim()) {
      setSvg("");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const $typst = await initTypst();
      
      // Wrap math content with appropriate Typst syntax
      // For math mode, wrap with $ $ for inline or $ ... $ for display
      let mainContent: string;
      
      if (displayMode) {
        // Display mode: center the equation
        mainContent = `#set page(width: auto, height: auto, margin: 8pt)
#set text(size: ${fontSize}pt, fill: rgb("${foregroundColor}"))
$ ${typstCode} $`;
      } else {
        // Inline mode
        mainContent = `#set page(width: auto, height: auto, margin: 4pt)
#set text(size: ${fontSize}pt, fill: rgb("${foregroundColor}"))
$${typstCode}$`;
      }

      const result = await $typst.svg({ mainContent });
      
      // Handle the result - it should be an SVG string
      if (typeof result === 'string') {
        setSvg(result);
        setError(null);
        onSuccess?.();
      } else if (result && typeof result === 'object') {
        // Some versions return an object with svg property
        const svgContent = result.svg || result.result || String(result);
        if (svgContent && svgContent.includes('<svg')) {
          setSvg(svgContent);
          setError(null);
          onSuccess?.();
        } else {
          throw new Error("Invalid SVG result from Typst compiler");
        }
      } else {
        throw new Error("Unexpected result type from Typst compiler");
      }
    } catch (err: any) {
      console.error("Typst render error:", err);
      const errorMessage = err?.message || String(err) || "Failed to render Typst";
      // Don't show "already initialized" as an error to the user
      if (errorMessage.includes("has been initialized")) {
        // This is a configuration issue, not a render issue - try to continue
        console.log("Typst configuration issue (likely HMR), will try to render anyway");
        return;
      }
      setError(errorMessage);
      setSvg("");
      onError?.(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [displayMode, foregroundColor, fontSize, onError, onSuccess]);

  useEffect(() => {
    // Debounce rendering
    if (renderTimeoutRef.current) {
      clearTimeout(renderTimeoutRef.current);
    }

    renderTimeoutRef.current = setTimeout(() => {
      renderTypst(code);
    }, 300);

    return () => {
      if (renderTimeoutRef.current) {
        clearTimeout(renderTimeoutRef.current);
      }
    };
  }, [code, renderTypst]);

  if (loading && !svg) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="animate-pulse text-gray-400">
          <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`text-red-500 text-sm p-2 ${className}`}>
        <div className="font-semibold">Typst Error:</div>
        <pre className="whitespace-pre-wrap text-xs mt-1">{error}</pre>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ backgroundColor }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

// Hook for direct Typst compilation
export function useTypst() {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initTypst()
      .then(() => setIsReady(true))
      .catch((err) => setError(err.message));
  }, []);

  const compile = useCallback(async (code: string, options?: {
    displayMode?: boolean;
    fontSize?: number;
    foregroundColor?: string;
  }) => {
    const $typst = await initTypst();
    
    const { displayMode = true, fontSize = 12, foregroundColor = "#000000" } = options || {};
    
    let mainContent: string;
    if (displayMode) {
      mainContent = `#set page(width: auto, height: auto, margin: 8pt)
#set text(size: ${fontSize}pt, fill: rgb("${foregroundColor}"))
$ ${code} $`;
    } else {
      mainContent = `#set page(width: auto, height: auto, margin: 4pt)
#set text(size: ${fontSize}pt, fill: rgb("${foregroundColor}"))
$${code}$`;
    }

    return $typst.svg({ mainContent });
  }, []);

  return { isReady, error, compile };
}

// Pre-initialize on module load
if (typeof window !== "undefined") {
  initTypst().catch(console.error);
}

export { initTypst };
