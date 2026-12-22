//! What WASI cannot tell the WASM binding about its process. Node can, so the
//! binding asks it once while it registers and keeps the answers here.

use std::path::PathBuf;

#[cfg(target_arch = "wasm32")]
static PROCESS_ID: std::sync::OnceLock<u32> = std::sync::OnceLock::new();
#[cfg(target_arch = "wasm32")]
static TEMP_DIR: std::sync::OnceLock<PathBuf> = std::sync::OnceLock::new();

/// Keeps the pid Node reported
#[cfg(target_arch = "wasm32")]
pub fn set_process_id(pid: u32) {
    let _ = PROCESS_ID.set(pid);
}

/// Keeps Node's `os.tmpdir()`
#[cfg(target_arch = "wasm32")]
pub fn set_os_temp_dir(dir: PathBuf) {
    let _ = TEMP_DIR.set(dir);
}

/// This process's id. On WASM, the pid Node reported, or else a random id that
/// stays the same for the process.
pub fn process_id() -> u32 {
    #[cfg(not(target_arch = "wasm32"))]
    {
        std::process::id()
    }
    #[cfg(target_arch = "wasm32")]
    {
        *PROCESS_ID.get_or_init(rand::random)
    }
}

/// The OS temp directory. On WASM, Node's `os.tmpdir()`, or else `$TMPDIR`,
/// then `/tmp`.
pub fn os_temp_dir() -> PathBuf {
    #[cfg(not(target_arch = "wasm32"))]
    {
        std::env::temp_dir()
    }
    #[cfg(target_arch = "wasm32")]
    {
        TEMP_DIR.get().cloned().unwrap_or_else(|| {
            std::env::var_os("TMPDIR").map_or_else(|| PathBuf::from("/tmp"), PathBuf::from)
        })
    }
}
