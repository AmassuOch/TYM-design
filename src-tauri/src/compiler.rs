//! Typst compilation and rendering
use crate::world::{TypstWorld, TEMPLATE_LINES};
use serde::{Deserialize, Serialize};
use typst::diag::SourceDiagnostic;

/// Compilation result returned to frontend
#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct CompileResult {
    pub success: bool,
    pub svg: Option<String>,
    pub errors: Vec<CompileError>,
}

/// A user-friendly error
#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct CompileError {
    pub line: usize,
    pub column: usize,
    pub message: String,
}

impl CompileError {
    fn from_diagnostic(diag: &SourceDiagnostic, world: &TypstWorld) -> Self {
        let span = diag.span;
        let message = diag.message.to_string();
        
        // Try to get source location
        let (line, column) = if let Some(id) = span.id() {
            if let Ok(source) = world.source(id) {
                if let Some(range) = source.range(span) {
                    let line = source.byte_to_line(range.start).unwrap_or(0);
                    let column = source.byte_to_column(range.start).unwrap_or(0);
                    // Subtract template lines so error matches user's view
                    let adjusted_line = line.saturating_sub(TEMPLATE_LINES);
                    (adjusted_line + 1, column + 1)  // 1-indexed
                } else {
                    (1, 1)
                }
            } else {
                (1, 1)
            }
        } else {
            (1, 1)
        };
        
        CompileError { line, column, message }
    }
}

/// Compile Typst source to SVG
pub fn compile_to_svg(snippet: &str) -> CompileResult {
    // Wrap the user snippet in our template
    let full_source = TypstWorld::wrap_snippet(snippet);
    let world = TypstWorld::new(full_source);
    
    // Compile the document
    let result = typst::compile(&world);
    
    match result.output {
        Ok(document) => {
            // Render first page to SVG
            if let Some(page) = document.pages.first() {
                let svg = typst_svg::svg(page);
                CompileResult {
                    success: true,
                    svg: Some(svg),
                    errors: vec![],
                }
            } else {
                CompileResult {
                    success: false,
                    svg: None,
                    errors: vec![CompileError {
                        line: 1,
                        column: 1,
                        message: "No output generated".to_string(),
                    }],
                }
            }
        }
        Err(errors) => {
            let compile_errors: Vec<CompileError> = errors
                .iter()
                .map(|e| CompileError::from_diagnostic(e, &world))
                .collect();
            
            CompileResult {
                success: false,
                svg: None,
                errors: compile_errors,
            }
        }
    }
}

/// Generate high-DPI PNG from SVG
pub fn svg_to_png(svg: &str, scale: f32) -> Result<Vec<u8>, String> {
    let options = usvg::Options::default();
    let tree = usvg::Tree::from_str(svg, &options)
        .map_err(|e| format!("SVG parse error: {}", e))?;
    
    let size = tree.size();
    let width = (size.width() * scale) as u32;
    let height = (size.height() * scale) as u32;
    
    if width == 0 || height == 0 {
        return Err("Invalid SVG dimensions".to_string());
    }
    
    let mut pixmap = tiny_skia::Pixmap::new(width, height)
        .ok_or("Failed to create pixmap")?;
    
    // Fill with white background for better compatibility
    pixmap.fill(tiny_skia::Color::WHITE);
    
    let transform = tiny_skia::Transform::from_scale(scale, scale);
    resvg::render(&tree, transform, &mut pixmap.as_mut());
    
    pixmap.encode_png()
        .map_err(|e| format!("PNG encoding error: {}", e))
}
