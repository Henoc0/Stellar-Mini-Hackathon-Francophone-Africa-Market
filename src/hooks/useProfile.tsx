import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export interface Profile {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  institution: string | null;
  avatar_url: string | null;
  verified_badge: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserStats {
  id: string;
  user_id: string;
  total_certifications: number;
  total_verifications: number;
  total_shares: number;
  storage_used: number;
  storage_limit: number;
  plan_type: string;
  certifications_limit: number;
  created_at: string;
  updated_at: string;
}

export const useProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchStats();
    } else {
      setProfile(null);
      setStats(null);
      setLoading(false);
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!error && data) {
      setProfile(data as Profile);
    }
    setLoading(false);
  };

  const fetchStats = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('user_stats')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!error && data) {
      setStats(data as UserStats);
    }
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('user_id', user.id);

    if (!error) {
      await fetchProfile();
    }

    return { error };
  };

  const updateStats = async (updates: Partial<UserStats>) => {
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('user_stats')
      .update(updates)
      .eq('user_id', user.id);

    if (!error) {
      await fetchStats();
    }

    return { error };
  };

  const incrementStat = async (stat: 'total_certifications' | 'total_verifications' | 'total_shares') => {
    if (!stats) return;
    await updateStats({ [stat]: (stats[stat] || 0) + 1 });
  };

  const uploadAvatar = async (file: File) => {
    if (!user) return { error: new Error('Not authenticated'), url: null };

    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/avatar.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(fileName, file, { upsert: true });

    if (uploadError) {
      return { error: uploadError, url: null };
    }

    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(fileName);

    const avatarUrl = `${data.publicUrl}?t=${Date.now()}`;

    await updateProfile({ avatar_url: avatarUrl });

    return { error: null, url: avatarUrl };
  };

  const getInitials = () => {
    if (!profile) return 'U';
    return `${profile.first_name?.[0] || ''}${profile.last_name?.[0] || ''}`.toUpperCase() || 'U';
  };

  return {
    profile,
    stats,
    loading,
    updateProfile,
    updateStats,
    incrementStat,
    uploadAvatar,
    getInitials,
    refetch: () => {
      fetchProfile();
      fetchStats();
    },
  };
};
