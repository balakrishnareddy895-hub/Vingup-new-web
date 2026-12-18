/* ONE config shared by the website and the Android app (same www folder).
   Both talk to the same Supabase project, so accounts and data are identical.
   Use only the public anon key here. Never put a service_role key in this file. */
window.VINGUP_CONFIG={
  SUPABASE_URL:"",       // e.g. https://xxxx.supabase.co
  SUPABASE_ANON_KEY:"",  // public anon key
  APP_VERSION:"38.4"
};
