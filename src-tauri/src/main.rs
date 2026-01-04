//! Typst Insert - A lightweight Typst math equation editor
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod clipboard;
mod commands;
mod compiler;
mod world;

use commands::{compile, get_default_preview, insert_to_clipboard};

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            compile,
            insert_to_clipboard,
            get_default_preview
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
