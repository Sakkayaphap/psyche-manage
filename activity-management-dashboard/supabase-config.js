// Supabase Configuration
console.log("Initializing Supabase...");

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://eqwzcxcniraalgfskqzi.supabase.co';
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_dB2uA-SDykIcJMnPc4Sh7Q_E32zY1Gi';

console.log("Supabase URL:", SUPABASE_URL);
console.log("Supabase Key length:", SUPABASE_ANON_KEY ? SUPABASE_ANON_KEY.length : 0);

if (!SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.length < 50) {
    console.warn("Warning: The Supabase Anon Key looks too short or is missing. Please check your Supabase Project Settings.");
}

try {
    if (!window.supabase) {
        console.error("Supabase library (CDN) not loaded!");
    } else {
        const _supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        window.supabaseClient = _supabase;
        console.log("Supabase client initialized successfully.");
    }
} catch (err) {
    console.error("Failed to initialize Supabase client:", err);
}
