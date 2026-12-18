/* ONE config shared by the website and the Android app (same www folder).
   Both talk to the same Supabase project, so accounts and data are identical.
   Use only the public anon key here. Never put a service_role key in this file. */
window.VINGUP_CONFIG = {
  SUPABASE_URL: "https://prvgluxnnxpdkdqbmxhn.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_mdTuyfEY0wZUPI_L8-FOIg_S5FhbMjz",
  APP_VERSION: "38.4"
};
