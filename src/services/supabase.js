import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://sgmapijgxbikctpnbpbh.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNnbWFwaWpneGJpa2N0cG5icGJoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzODA4NDksImV4cCI6MjA3Nzk1Njg0OX0.Pu-VPSvhIyPRa5IsUyRhiNmhUBzuBgHScFf1Gv9OSgk";
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
