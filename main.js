// TYM - Typst Math Insert
// Main JavaScript application

// Helper function to invoke Tauri commands
async function invoke(cmd, args) {
    return window.__TAURI__.core.invoke(cmd, args);
}

// State
let editor = null;
let currentSvg = null;
let compileTimeout = null;
const DEBOUNCE_MS = 150;

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', init);

// DOM Elements (will be set in init)
let statusSuccess, statusLoading, statusError, preview, errorPanel, errorMessage, btnInsert, btnCancel;

// Initialize Monaco Editor
async function initEditor() {
    return new Promise((resolve, reject) => {
        // Load Monaco from CDN
        window.require.config({ 
            paths: { 
                'vs': 'https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs' 
            }
        });

        window.require(['vs/editor/editor.main'], function() {
            // Register Typst language
            monaco.languages.register({ id: 'typst' });
            
            // Typst syntax highlighting
            monaco.languages.setMonarchTokensProvider('typst', {
                tokenizer: {
                    root: [
                        // Comments
                        [/\/\/.*$/, 'comment'],
                        [/\/\*/, 'comment', '@comment'],
                        
                        // Math mode
                        [/\$/, 'delimiter.math', '@math'],
                        
                        // Functions and keywords
                        [/#[a-zA-Z_][a-zA-Z0-9_]*/, 'keyword'],
                        
                        // Strings
                        [/"[^"]*"/, 'string'],
                        
                        // Numbers
                        [/\d+(\.\d+)?(em|pt|cm|mm|in|%)?/, 'number'],
                        
                        // Operators
                        [/[+\-*\/=<>!&|^~]/, 'operator'],
                        
                        // Brackets
                        [/[(){}\[\]]/, 'bracket'],
                    ],
                    comment: [
                        [/[^/*]+/, 'comment'],
                        [/\*\//, 'comment', '@pop'],
                        [/[/*]/, 'comment']
                    ],
                    math: [
                        [/\$/, 'delimiter.math', '@pop'],
                        [/[a-zA-Z]+/, 'variable'],
                        [/[0-9]+/, 'number'],
                        [/[+\-*\/=<>^_]/, 'operator'],
                        [/[()]/, 'bracket'],
                        [/./, 'string']
                    ]
                }
            });

            // Define Typst theme
            monaco.editor.defineTheme('typst-light', {
                base: 'vs',
                inherit: true,
                rules: [
                    { token: 'keyword', foreground: '0071e3', fontStyle: 'bold' },
                    { token: 'comment', foreground: '6e6e73', fontStyle: 'italic' },
                    { token: 'string', foreground: 'c41a16' },
                    { token: 'number', foreground: '1c00cf' },
                    { token: 'delimiter.math', foreground: '9c27b0' },
                    { token: 'variable', foreground: '5856d6' },
                    { token: 'operator', foreground: '000000' },
                ],
                colors: {
                    'editor.background': '#ffffff',
                    'editor.foreground': '#1d1d1f',
                    'editorLineNumber.foreground': '#c7c7cc',
                    'editor.lineHighlightBackground': '#f5f5f7',
                    'editorCursor.foreground': '#0071e3',
                }
            });

            // Create editor instance
            editor = monaco.editor.create(document.getElementById('editor'), {
                value: '$x = (-b plus.minus sqrt(b^2 - 4 a c)) / (2a)$',
                language: 'typst',
                theme: 'typst-light',
                minimap: { enabled: false },
                lineNumbers: 'off',
                scrollBeyondLastLine: false,
                wordWrap: 'on',
                fontSize: 14,
                fontFamily: "'SF Mono', 'Fira Code', 'Consolas', monospace",
                padding: { top: 10, bottom: 10 },
                automaticLayout: true,
                scrollbar: {
                    vertical: 'auto',
                    horizontal: 'auto',
                    verticalScrollbarSize: 8,
                    horizontalScrollbarSize: 8,
                },
                overviewRulerLanes: 0,
                hideCursorInOverviewRuler: true,
                overviewRulerBorder: false,
                renderLineHighlight: 'none',
                contextmenu: false,
            });

            // Listen for content changes
            editor.onDidChangeModelContent(() => {
                scheduleCompile();
            });

            resolve(editor);
        });
    });
}

// Schedule compilation with debounce
function scheduleCompile() {
    if (compileTimeout) {
        clearTimeout(compileTimeout);
    }
    
    setStatus('loading');
    
    compileTimeout = setTimeout(async () => {
        await compile();
    }, DEBOUNCE_MS);
}

// Compile the current snippet
async function compile() {
    const snippet = editor.getValue();
    
    if (!snippet.trim()) {
        setStatus('success');
        preview.innerHTML = '<span style="color: #6e6e73; font-style: italic;">Enter Typst code above...</span>';
        currentSvg = null;
        btnInsert.disabled = true;
        return;
    }
    
    try {
        const result = await invoke('compile', { snippet });
        
        if (result.success && result.svg) {
            currentSvg = result.svg;
            preview.innerHTML = result.svg;
            errorPanel.style.display = 'none';
            setStatus('success');
            btnInsert.disabled = false;
        } else {
            currentSvg = null;
            showError(result.errors);
            setStatus('error');
            btnInsert.disabled = true;
        }
    } catch (error) {
        console.error('Compilation error:', error);
        showError([{ line: 1, column: 1, message: String(error) }]);
        setStatus('error');
        btnInsert.disabled = true;
    }
}

// Set status indicator
function setStatus(status) {
    statusSuccess.style.display = status === 'success' ? 'flex' : 'none';
    statusLoading.style.display = status === 'loading' ? 'flex' : 'none';
    statusError.style.display = status === 'error' ? 'flex' : 'none';
}

// Show error in preview panel
function showError(errors) {
    if (errors && errors.length > 0) {
        const err = errors[0];
        const location = `error: line ${err.line}, column ${err.column}:`;
        errorMessage.textContent = `${location} ${err.message}`;
    } else {
        errorMessage.textContent = 'Unknown error';
    }
    errorPanel.style.display = 'flex';
    preview.innerHTML = '';
}

// Insert to clipboard and close
async function insertToClipboard() {
    if (!currentSvg) return;
    
    btnInsert.disabled = true;
    btnInsert.textContent = 'Copying...';
    
    try {
        await invoke('insert_to_clipboard', { svg: currentSvg });
        
        // Brief success feedback
        btnInsert.textContent = 'Copied!';
        btnInsert.style.background = '#30d158';
        
        setTimeout(async () => {
            // Close the window
            const appWindow = getCurrentWindow();
            await appWindow.close();
        }, 300);
    } catch (error) {
        console.error('Clipboard error:', error);
        btnInsert.textContent = 'Error!';
        btnInsert.style.background = '#ff3b30';
        
        setTimeout(() => {
            btnInsert.textContent = 'Insert';
            btnInsert.style.background = '';
            btnInsert.disabled = false;
        }, 1500);
    }
}

// Cancel and close
async function cancel() {
    try {
        const { getCurrentWindow } = window.__TAURI__.window;
        const appWindow = getCurrentWindow();
        await appWindow.close();
    } catch (e) {
        console.error('Close error:', e);
        window.close();
    }
}

// Initialize app
async function init() {
    // Get DOM elements
    statusSuccess = document.getElementById('status-success');
    statusLoading = document.getElementById('status-loading');
    statusError = document.getElementById('status-error');
    preview = document.getElementById('preview');
    errorPanel = document.getElementById('error-panel');
    errorMessage = document.getElementById('error-message');
    btnInsert = document.getElementById('btn-insert');
    btnCancel = document.getElementById('btn-cancel');
    
    // Set up event listeners first
    btnInsert.addEventListener('click', insertToClipboard);
    btnCancel.addEventListener('click', cancel);
    
    // Click on error status to toggle error panel
    statusError.addEventListener('click', () => {
        if (errorPanel.style.display === 'none') {
            errorPanel.style.display = 'flex';
        } else {
            errorPanel.style.display = 'none';
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to insert
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            if (!btnInsert.disabled) {
                insertToClipboard();
            }
        }
        // Escape to cancel
        if (e.key === 'Escape') {
            cancel();
        }
    });
    
    // Load Monaco loader
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs/loader.js';
    script.onload = async () => {
        try {
            await initEditor();
            // Initial compile
            await compile();
        } catch (e) {
            console.error('Editor init error:', e);
            preview.innerHTML = '<span style="color: red;">Failed to load editor: ' + e.message + '</span>';
        }
    };
    script.onerror = () => {
        console.error('Failed to load Monaco loader');
        preview.innerHTML = '<span style="color: red;">Failed to load editor</span>';
    };
    document.head.appendChild(script);
}
