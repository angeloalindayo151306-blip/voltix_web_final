// js/supabase-config.js

// 1) EXACT values from Supabase → Settings → API
const SUPABASE_URL = "https://nftmstkhlyzhudanqydo.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mdG1zdGtobHl6aHVkYW5xeWRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2NzA0MTIsImV4cCI6MjA4MDI0NjQxMn0.oJM4KO0wI8nmB86h2PbY7AFks5XiJCyjY8RndEadWmI"; // paste full anon key

// 2) Quick sanity checks in console
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error("Supabase URL or anon key is missing!");
}

console.log("Supabase URL:", SUPABASE_URL);
console.log("Anon key starts with:", SUPABASE_ANON_KEY.slice(0, 10));
console.log("Anon key length:", SUPABASE_ANON_KEY.length);

// 3) Create the Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log("Supabase client initialized:", SUPABASE_URL);