/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AuctionAsset {
  id: string;
  name: string;
  category: string;
  tagline: string;
  image: string;
  estimatedValue: number;
  currentBid: number;
  currency: string;
  totalBids: number;
  timeLeftSeconds: number; // For interactive countdown
  statusText: string;
  watchersCount: number;
  creatorSymbol: string;
  rarityBadge?: string;
  glowingColor?: "gold" | "blue" | "orange";
}

export interface ActivityTicker {
  id: string;
  user: string;
  action: "placed_bid" | "joined_waitlist" | "viewing_asset" | "unlocked_vip";
  assetName: string;
  amount?: number;
  timestamp: string;
}

export interface SystemStats {
  activeWaitlist: number;
  upcomingAssetsCount: number;
  totalIntersects: number;
  simulatedVolume: number;
}
