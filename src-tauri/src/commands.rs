//! Tauri commands exposed to frontend
use crate::clipboard::copy_to_clipboard;
use crate::compiler::{compile_to_svg, CompileResult};
use tauri::command;

/// Compile Typst snippet and return SVG
#[command]
pub fn compile(snippet: String) -> CompileResult {
    compile_to_svg(&snippet)
}

/// Copy the rendered equation to clipboard (SVG + PNG)
#[command]
pub fn insert_to_clipboard(svg: String) -> Result<(), String> {
    copy_to_clipboard(&svg)
}

/// Get the template preview (for showing default state)
#[command]
pub fn get_default_preview() -> CompileResult {
    // Show a sample equation by default
    compile_to_svg(r#"$x = (-b plus.minus sqrt(b^2 - 4 a c)) / (2a)$"#)
}
