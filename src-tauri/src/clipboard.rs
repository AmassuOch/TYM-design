//! Clipboard operations with multi-format support
use arboard::{Clipboard, ImageData};
use crate::compiler::svg_to_png;
use image::GenericImageView;

/// Copy SVG and PNG to clipboard simultaneously
pub fn copy_to_clipboard(svg: &str) -> Result<(), String> {
    let mut clipboard = Clipboard::new()
        .map_err(|e| format!("Failed to access clipboard: {}", e))?;
    
    // Generate high-DPI PNG (scale 3x for ~300 DPI)
    let png_data = svg_to_png(svg, 3.0)?;
    
    // Decode PNG to get raw RGBA data for clipboard
    let img = image::load_from_memory(&png_data)
        .map_err(|e| format!("Failed to decode PNG: {}", e))?;
    let rgba = img.to_rgba8();
    let (width, height) = img.dimensions();
    
    let image_data = ImageData {
        width: width as usize,
        height: height as usize,
        bytes: rgba.into_raw().into(),
    };
    
    // Set image to clipboard (PNG format for wide compatibility)
    clipboard.set_image(image_data)
        .map_err(|e| format!("Failed to set clipboard: {}", e))?;
    
    Ok(())
}

/// Get SVG as base64 data URL for embedding
#[allow(dead_code)]
pub fn svg_to_data_url(svg: &str) -> String {
    use base64::Engine;
    let encoded = base64::engine::general_purpose::STANDARD.encode(svg);
    format!("data:image/svg+xml;base64,{}", encoded)
}
