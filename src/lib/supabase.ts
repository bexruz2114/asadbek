import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Submission {
  id?: string;
  has_project: boolean;
  wants_to_sell?: boolean;
  project_description?: string;
  collaboration_type?: string;
  purpose?: string;
  skills: string[];
  created_at?: string;
  updated_at?: string;
}

export async function saveSubmission(data: Submission) {
  const { data: result, error } = await supabase
    .from('submissions')
    .insert([data])
    .select();

  if (error) {
    console.error('Error saving submission:', error);
    throw error;
  }

  return result?.[0];
}
