//! Typst World implementation for in-memory compilation
use std::collections::HashMap;
use chrono::{Datelike, Local};
use fontdb::{Database, Source};
use once_cell::sync::Lazy;
use parking_lot::Mutex;
use typst::diag::{FileError, FileResult};
use typst::foundations::{Bytes, Datetime};
use typst::syntax::{FileId, Source as TypstSource, VirtualPath};
use typst::text::{Font, FontBook};
use typst::utils::LazyHash;
use typst::Library;

/// Template line count (used to offset error line numbers)
pub const TEMPLATE_LINES: usize = 3;

/// The hidden template that wraps user snippets
pub const TEMPLATE: &str = r#"#set page(width: auto, height: auto, margin: 5pt, background:none, fill: none)
#set text(font:"Kp-Math" ,size: 14pt)
"#;

/// Global font database loaded once
static FONTS: Lazy<(Vec<Font>, FontBook)> = Lazy::new(|| {
    let mut fonts = Vec::new();
    let mut book = FontBook::new();
    
    // Load embedded fonts from typst-assets (includes math fonts)
    for font_data in typst_assets::fonts() {
        let buffer = Bytes::from_static(font_data);
        for font in Font::iter(buffer) {
            book.push(font.info().clone());
            fonts.push(font);
        }
    }
    
    // Also load system fonts
    let mut fontdb = Database::new();
    fontdb.load_system_fonts();
    
    #[cfg(target_os = "windows")]
    {
        if let Some(local) = dirs::data_local_dir() {
            let font_dir = local.join("Microsoft").join("Windows").join("Fonts");
            if font_dir.exists() {
                fontdb.load_fonts_dir(&font_dir);
            }
        }
    }
    
    for face in fontdb.faces() {
        if let Source::File(path) = &face.source {
            if let Ok(data) = std::fs::read(path) {
                let buffer = Bytes::from(data);
                for font in Font::iter(buffer) {
                    book.push(font.info().clone());
                    fonts.push(font);
                }
            }
        }
    }
    
    eprintln!("Loaded {} fonts", fonts.len());
    
    (fonts, book)
});
/// In-memory Typst World
pub struct TypstWorld {
    library: LazyHash<Library>,
    book: LazyHash<FontBook>,
    fonts: Vec<Font>,
    source: TypstSource,
    files: Mutex<HashMap<FileId, Bytes>>,
}

impl TypstWorld {
    /// Create a new world with the given source code
    pub fn new(source_code: String) -> Self {
        let (fonts, book) = FONTS.clone();
        
        let main_id = FileId::new(None, VirtualPath::new("main.typ"));
        let source = TypstSource::new(main_id, source_code);
        
        Self {
            library: LazyHash::new(Library::default()),
            book: LazyHash::new(book),
            fonts,
            source,
            files: Mutex::new(HashMap::new()),
        }
    }
    
    /// Wrap user snippet in the template
    pub fn wrap_snippet(snippet: &str) -> String {
        format!("{}{}", TEMPLATE, snippet)
    }
    
    /// Get source for error reporting
    pub fn source(&self, id: FileId) -> FileResult<TypstSource> {
        <Self as typst::World>::source(self, id)
    }
}

impl typst::World for TypstWorld {
    fn library(&self) -> &LazyHash<Library> {
        &self.library
    }

    fn book(&self) -> &LazyHash<FontBook> {
        &self.book
    }

    fn main(&self) -> FileId {
        self.source.id()
    }

    fn source(&self, id: FileId) -> FileResult<TypstSource> {
        if id == self.source.id() {
            Ok(self.source.clone())
        } else {
            Err(FileError::NotFound(id.vpath().as_rootless_path().into()))
        }
    }

    fn file(&self, id: FileId) -> FileResult<Bytes> {
        self.files
            .lock()
            .get(&id)
            .cloned()
            .ok_or_else(|| FileError::NotFound(id.vpath().as_rootless_path().into()))
    }

    fn font(&self, index: usize) -> Option<Font> {
        self.fonts.get(index).cloned()
    }

    fn today(&self, offset: Option<i64>) -> Option<Datetime> {
        let now = Local::now();
        let offset = offset.unwrap_or(0);
        let hours = chrono::Duration::hours(offset);
        let adjusted = now.checked_add_signed(hours)?;
        
        Datetime::from_ymd(
            adjusted.year(),
            adjusted.month().try_into().ok()?,
            adjusted.day().try_into().ok()?,
        )
    }
}
