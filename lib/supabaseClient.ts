// lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://atxpklbzhtwrypqrksrs.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_rQLcYF8_DN5cGjhNk6QGOg_ivxeHscQ';

// 简单类型，根据你在 Supabase 里建的表字段来
export type Group = {
    id: string;
    store_name: string;
    dish_name: string | null;
    budget_min: number | null;
    budget_max: number | null;
    max_people: number;
    current_people: number;
    meet_time: string; // ISO 字符串
    created_at: string;
  };
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);