import { AuctionAsset, ActivityTicker } from "./types";

export const INITIAL_ASSETS: AuctionAsset[] = [
  {
    id: "asset_porsche",
    name: "Porsche 911 GT3 RS Coupe (992)",
    category: "Siêu Xe Thể Thao",
    tagline: "Phân khúc đua chuyên nghiệp, số lượng cực hạn chỉ dành cho VIP",
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600",
    estimatedValue: 18500000000,
    currentBid: 12200000000,
    currency: "đ",
    totalBids: 48,
    timeLeftSeconds: 154200,
    statusText: "GIỚI HẠN",
    watchersCount: 2405,
    creatorSymbol: "992-GERMANY",
    rarityBadge: "1 Of 3 Toàn Quốc",
    glowingColor: "blue"
  },
  {
    id: "asset_rolex",
    name: "Rolex Daytona Meteorite Gold 18K",
    category: "Đồng Hồ Cao Cấp",
    tagline: "Vàng nguyên khối đúc tinh xảo, mặt số thiên thạch hiếm hoi khó sở hữu",
    image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=600",
    estimatedValue: 1850000000,
    currentBid: 1250000000,
    currency: "đ",
    totalBids: 32,
    timeLeftSeconds: 84600,
    statusText: "SIÊU HIẾM",
    watchersCount: 1842,
    creatorSymbol: "SWISS-CRAFTS",
    rarityBadge: "Mặt Thiên Thạch",
    glowingColor: "gold"
  },
  {
    id: "asset_hermes",
    name: "Hermès Birkin Alligator 25 Black Rose",
    category: "Túi Xách Cao Cấp",
    tagline: "Chế tác từ da cá sấu Nile quý tộc, phần cứng mạ vàng 24K rực rỡ",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600",
    estimatedValue: 2400000000,
    currentBid: 1650000000,
    currency: "đ",
    totalBids: 19,
    timeLeftSeconds: 98400,
    statusText: "VIP ONLY",
    watchersCount: 938,
    creatorSymbol: "HERMES-PARIS",
    rarityBadge: "Độc Quyền",
    glowingColor: "orange"
  },
  {
    id: "asset_toy",
    name: "Bearbrick Karimoku Horizon Custom Art",
    category: "Nghệ Thuật Đương Đại",
    tagline: "Gỗ sồi cao cấp khảm Horizon phủ sơn bóng thủ công Nhật Bản",
    image: "https://images.unsplash.com/photo-1559251606-c623743a6d76?auto=format&fit=crop&q=80&w=600",
    estimatedValue: 480000000,
    currentBid: 320000000,
    currency: "đ",
    totalBids: 26,
    timeLeftSeconds: 121500,
    statusText: "LIMITED EDITION",
    watchersCount: 1120,
    creatorSymbol: "MEDICOM-JP",
    rarityBadge: "Sản xuất giới hạn 50 chiếc toàn cầu",
    glowingColor: "blue"
  },
  {
    id: "asset_villa",
    name: "Penthouse Sky Villa Horizon Oceanfront",
    category: "Bất Động Sản",
    tagline: "Căn hộ siêu cao cấp tràn kính 360 độ ngắm hoàng hôn trực bãi biển",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=600",
    estimatedValue: 45000000000,
    currentBid: 31000000000,
    currency: "đ",
    totalBids: 15,
    timeLeftSeconds: 245300,
    statusText: "SIÊU BIỆT THỰ",
    watchersCount: 3820,
    creatorSymbol: "DC-PROPERTIES",
    rarityBadge: "Chủ Quyền Sổ Đỏ VIP",
    glowingColor: "gold"
  }
];

export const RAW_ACTIVITIES: ActivityTicker[] = [
  { id: "act_1", user: "Phạm Hùng K*", action: "joined_waitlist", assetName: "Hội Viên Trải Nghiệm Sớm", timestamp: "Giây trước" },
  { id: "act_2", user: "Lê Minh Tu*", action: "placed_bid", assetName: "Porsche 911 GT3 RS", amount: 12200000000, timestamp: "1 phút trước" },
  { id: "act_3", user: "Nguyễn Th*", action: "joined_waitlist", assetName: "Sự kiện Đấu Giá Rolex Daytona", timestamp: "2 phút trước" },
  { id: "act_4", user: "Trần Thế A*", action: "viewing_asset", assetName: "Penthouse Sky Villa", timestamp: "5 phút trước" },
  { id: "act_5", user: "Hoàng Gia B*", action: "placed_bid", assetName: "Rolex Cosmograph Daytona", amount: 1250000000, timestamp: "6 phút trước" },
  { id: "act_6", user: "Vũ Hải L*", action: "joined_waitlist", assetName: "Hội Viên VIP Kim Cương", timestamp: "9 phút trước" }
];
