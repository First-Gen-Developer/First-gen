import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || "https://sqxjdgipfskkcqycsmcs.supabase.co";
const supabaseKey = process.env.REACT_APP_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_ezg5g5plmvxNwrn-YtS4JQ_CzDaaJXw";

export const supabase = createClient(supabaseUrl, supabaseKey);