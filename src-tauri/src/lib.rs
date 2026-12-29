#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  let builder = tauri::Builder::default();
  // Only builds containing a real verification key can enable updates.
  #[cfg(desktop)]
  let builder = if let Some(key) = option_env!("ADVOCATE_UPDATER_PUBLIC_KEY").filter(|s| !s.is_empty()) {
    builder.plugin(tauri_plugin_updater::Builder::new().pubkey(key).build()).plugin(tauri_plugin_process::init())
  } else { builder };
  builder
    .setup(|app| {
      if cfg!(debug_assertions) {
        app.handle().plugin(
          tauri_plugin_log::Builder::default()
            .level(log::LevelFilter::Info)
            .build(),
        )?;
      }
      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("error while building tauri application");
}
