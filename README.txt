VINGUP CHAT - web + Android (one codebase)

The folder "www" IS the website and IS the app. Same files, same Supabase project,
so the website and the APK share accounts and data.

STEP 1  Fill www/config.js with your Supabase URL and anon key (anon key only).

STEP 2  Website: upload the "www" folder to Netlify, Vercel, Cloudflare Pages or
        Firebase Hosting. It must be served over https.

STEP 3  APK (on a computer with Node.js and Android Studio installed):
        npm install
        npx cap add android
        npx cap sync android
        npx cap open android
        In Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s)
        (for Play Store use Build > Generate Signed Bundle > Android App Bundle).

NO-COMPUTER OPTION  Host the website first, then paste its https address into
        pwabuilder.com and download the Android package (it builds the APK/AAB
        for you).

Keep the same App ID (com.vingup.chat) and the same signing key for every update.
