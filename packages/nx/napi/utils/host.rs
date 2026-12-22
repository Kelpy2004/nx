//! What WASI cannot tell the WASM binding about its process, asked of Node once
//! while the binding registers

use std::path::PathBuf;

use napi::bindgen_prelude::{Function, JsObjectValue, Object};
use nx_core::utils::host;

#[napi(module_exports)]
pub fn read_host_from_node(_exports: Object, env: napi::Env) -> napi::Result<()> {
    // An error here would fail the binding's load; the getters fall back instead.
    let _ = read_host(&env);
    Ok(())
}

fn read_host(env: &napi::Env) -> napi::Result<()> {
    let process: Object = env.get_global()?.get_named_property("process")?;
    host::set_process_id(process.get_named_property("pid")?);
    let get_builtin_module: Function<&str, Object> =
        process.get_named_property("getBuiltinModule")?;
    let tmpdir: Function<(), String> = get_builtin_module
        .call("os")?
        .get_named_property("tmpdir")?;
    host::set_os_temp_dir(PathBuf::from(tmpdir.call(())?));
    Ok(())
}
