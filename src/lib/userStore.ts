// User profile store using localStorage

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  institution: string;
  avatar?: string;
  joinDate: string;
  verifiedBadge: boolean;
}

export interface UserStats {
  totalCertifications: number;
  totalVerifications: number;
  totalShares: number;
  storageUsed: number; // in bytes
  storageLimit: number; // in bytes
  planType: "free" | "pro" | "enterprise";
  certificationsLimit: number;
}

const PROFILE_KEY = "educred_user_profile";
const STATS_KEY = "educred_user_stats";

const defaultProfile: UserProfile = {
  firstName: "Jean",
  lastName: "Dupont",
  email: "jean.dupont@email.com",
  institution: "Université de Paris",
  joinDate: "2024-01-01",
  verifiedBadge: false,
};

const defaultStats: UserStats = {
  totalCertifications: 2,
  totalVerifications: 12,
  totalShares: 5,
  storageUsed: 4.2 * 1024 * 1024, // 4.2 MB
  storageLimit: 50 * 1024 * 1024, // 50 MB for free plan
  planType: "free",
  certificationsLimit: 3,
};

export const getUserProfile = (): UserProfile => {
  const stored = localStorage.getItem(PROFILE_KEY);
  if (!stored) {
    return defaultProfile;
  }
  return { ...defaultProfile, ...JSON.parse(stored) };
};

export const saveUserProfile = (profile: Partial<UserProfile>): void => {
  const current = getUserProfile();
  localStorage.setItem(PROFILE_KEY, JSON.stringify({ ...current, ...profile }));
};

export const getUserStats = (): UserStats => {
  const stored = localStorage.getItem(STATS_KEY);
  if (!stored) {
    return defaultStats;
  }
  return { ...defaultStats, ...JSON.parse(stored) };
};

export const saveUserStats = (stats: Partial<UserStats>): void => {
  const current = getUserStats();
  localStorage.setItem(STATS_KEY, JSON.stringify({ ...current, ...stats }));
};

export const incrementStat = (stat: keyof Pick<UserStats, 'totalCertifications' | 'totalVerifications' | 'totalShares'>): void => {
  const current = getUserStats();
  saveUserStats({ [stat]: current[stat] + 1 });
};

export const getInitials = (profile: UserProfile): string => {
  return `${profile.firstName[0] || ''}${profile.lastName[0] || ''}`.toUpperCase();
};

export const formatStorageSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
};
