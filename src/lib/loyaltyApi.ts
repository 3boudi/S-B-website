export const LOYALTY_API_BASE = (
  process.env.NEXT_PUBLIC_LOYALTY_API_URL || 'https://loyalty-api.salondz.tech'
).replace(/\/+$/, '');

export interface PublicSalonInfo {
  salon_name: string;
  program_name: string;
  points_label: string;
  visits_required: number;
  reward_title: string;
  reward_description: string;
  reward_ready_text: string;
  primary_color: string;
  secondary_color: string;
  language: string;
  is_active: boolean;
  allow_self_registration?: boolean;
  google_wallet_available?: boolean;
  apple_wallet_status?: string;
}

export interface PublicCardInfo {
  display_name: string;
  membership_code: string;
  qr_payload: string;
  current_visits: number;
  total_lifetime_visits?: number;
  rewards_available: number;
  rewards_redeemed_count?: number;
  status: string;
  updated_at?: string;
}
