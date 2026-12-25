import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://yxwwgynxgihrktwndhep.supabase.co";

const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_d5jPPSIuz8nC-3wwuH1PvQ_3CJYfypR";

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export type I18nValue = Record<string, string> | null;

export function localized(value: I18nValue, language = "en"): string {
  if (!value) return "";
  return value[language] || value.en || value.hi || value.ml || "";
}
