import { supabase } from './supabase';

export interface UserProfile {
  username: string;
  password: string;
  role: 'job_seeker' | 'employer';
  email?: string;
  phone?: string;
  avatar_url?: string;
  bio?: string;
  location?: string;
  skills?: string[];
  joined_group: boolean;
  added_friends: boolean;
}

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function registerUser(profile: UserProfile) {
  const passwordHash = await hashPassword(profile.password);

  const { data, error } = await supabase
    .from('users')
    .insert({
      username: profile.username,
      password_hash: passwordHash,
      role: profile.role,
      email: profile.email || null,
      phone: profile.phone || null,
      avatar_url: profile.avatar_url || null,
      bio: profile.bio || null,
      location: profile.location || null,
      skills: profile.skills || null,
      joined_group: profile.joined_group,
      added_friends: profile.added_friends,
    })
    .select()
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function loginUser(username: string, password: string) {
  const passwordHash = await hashPassword(password);

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('username', username)
    .eq('password_hash', passwordHash)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('Invalid username or password');
  }

  return data;
}

export function validateUsername(username: string): boolean {
  return username.endsWith('.dev') || username.endsWith('_dev');
}
