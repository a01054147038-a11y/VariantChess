import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://ogzmlpmznyzxlgkjwnad.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZZuZQyRBA3dxr0s1W-1Ifw_BjulMae-";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
