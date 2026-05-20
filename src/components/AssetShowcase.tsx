import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AuctionAsset } from "../types";
import { INITIAL_ASSETS } from "../data";
import { Coins, Gavel, Clock } from "lucide-react";

export default function AssetShowcase() {
  const [assets, setAssets] = useState<AuctionAsset[]>(INITIAL_ASSETS);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [activeBidId, setActiveBidId] = useState<string | null>(null);
  const [successBidMessage, setSuccessBidMessage] = useState<string | null>(null);

  // Countdown timers animation tick
  useEffect(() => {
    const timer = setInterval(() => {
      setAssets((prevAssets) =>
        prevAssets.map((asset) => {
          if (asset.timeLeftSeconds > 2) {
            return {
              ...asset,
              timeLeftSeconds: asset.timeLeftSeconds - 1,
            };
          }
          return asset;
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatMoney = (value: number) => {
    return value.toLocaleString("vi-VN");
  };

  const getGlowStyles = (color?: string) => {
    switch (color) {
      case "blue":
        return "border-sky-500/20 hover:border-sky-500/60 shadow-sky-500/5 hover:shadow-sky-500/10 box-glow-blue";
      case "orange":
        return "border-orange-500/20 hover:border-orange-500/60 shadow-orange-500/5 hover:shadow-orange-500/10 box-glow-orange";
      case "gold":
      default:
        return "border-amber-500/20 hover:border-amber-500/60 shadow-amber-500/5 hover:shadow-amber-500/10 box-glow-gold";
    }
  };

  const formatTime = (totalSeconds: number) => {
    const d = Math.floor(totalSeconds / (3600 * 24));
    const h = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    
    return `${d} ngày ${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSimulatedBid = (assetId: string) => {
    setActiveBidId(assetId);
    
    setAssets((prevAssets) =>
      prevAssets.map((asset) => {
        if (asset.id === assetId) {
          // Increment bid simulation values
          const increment = Math.floor(asset.estimatedValue * 0.02); // 2% value increment
          const nextBid = asset.currentBid + increment;
          setSuccessBidMessage(`Cập nhật: Bạn đã giả lập nâng bước giá [${asset.name}] thêm +${increment.toLocaleString("vi-VN")} đ thành công!`);
          return {
            ...asset,
            currentBid: nextBid,
            totalBids: asset.totalBids + 1,
            watchersCount: asset.watchersCount + 5 // Simulates engagement tick
          };
        }
        return asset;
      })
    );

    // Fade toast
    setTimeout(() => {
      setActiveBidId(null);
    }, 1200);

    setTimeout(() => {
      setSuccessBidMessage(null);
    }, 4000);
  };

  const categories = ["ALL", "Siêu Xe Thể Thao", "Đồng Hồ Cao Cấp", "Túi Xách Cao Cấp", "Bất Động Sản", "Nghệ Thuật Đương Đại"];
  const filteredAssets = selectedCategory === "ALL" 
    ? assets 
    : assets.filter(item => item.category === selectedCategory);

  return (
    <div className="w-full relative py-12 px-4 max-w-7xl mx-auto">
      
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-zinc-900/5 rounded-full filter blur-3xl pointer-events-none" />

      {/* Headline & Category controls */}
      <div className="text-center mb-10">
        <span className="text-[10px] tracking-widest font-mono text-orange-400 uppercase bg-orange-500/5 px-3 py-1 rounded border border-orange-500/20 inline-block mb-3">
          MOCKUP TRẢI NGHIỆM ĐẤU GIÁ
        </span>
        <h2 className="text-2xl md:text-4xl font-extrabold text-white font-display text-glow-gold tracking-tight">
          Danh Mục Tài Sản Đấu Giá Độc Quyền
        </h2>
        <p className="text-xs text-slate-400 mt-2 max-w-xl mx-auto">
          Nhấp thử vào nút <span className="text-orange-400 font-bold">Đặt Giá Giả Lập</span> dưới mỗi thẻ để trải nghiệm cách đấu lệnh thời gian thực siêu tốc độ cao của DCAuction.
        </p>

        {/* Filter Badges navigation */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-8 max-w-2xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-orange-600 to-amber-500 text-black font-extrabold box-glow-orange border border-transparent"
                  : "bg-neutral-950/60 text-slate-400 hover:text-slate-100 border border-slate-800/80 hover:bg-neutral-900"
              }`}
            >
              {cat === "ALL" ? "Tất Cả" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Floating alert status */}
      <AnimatePresence>
        {successBidMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 p-4 rounded-xl bg-orange-500 text-black shadow-2xl max-w-sm w-full text-xs font-mono font-bold flex items-center gap-2 border-2 border-white/60 text-center"
          >
            <Gavel className="w-5 h-5 shrink-0 animate-bounce" />
            <span>{successBidMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Asset Preview Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredAssets.map((asset) => {
            const glowClass = getGlowStyles(asset.glowingColor);
            const isCurrentlyBidding = activeBidId === asset.id;

            return (
              <motion.div
                key={asset.id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className={`group flex flex-col justify-between rounded-xl bg-neutral-950/80 backdrop-blur-md border overflow-hidden transition-all duration-300 relative hover:-translate-y-2 ${glowClass}`}
              >
                {/* Premium category header ribbon */}
                <div className="absolute top-3 left-3 z-20 flex flex-col gap-1 items-start">
                  <span className="bg-black/80 text-white border border-slate-800 text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {asset.category}
                  </span>
                  
                  {asset.rarityBadge && (
                    <span className="bg-gradient-to-r from-orange-600 to-amber-500 text-black text-[8px] font-mono font-black px-2 py-0.5 rounded-sm uppercase tracking-wider block">
                      {asset.rarityBadge}
                    </span>
                  )}
                </div>

                {/* Simulated live visual stats overlay on card */}
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-black/80 px-2 py-0.5 rounded border border-slate-800">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
                  </span>
                  <span className="text-[9px] font-mono text-slate-300">
                    {asset.watchersCount.toLocaleString()} quan tâm
                  </span>
                </div>

                {/* Visual Image Presentation (No-Referrer used for security) */}
                <div className="w-full h-48 overflow-hidden relative bg-neutral-900 border-b border-slate-800/60">
                  <img
                    src={asset.image}
                    alt={asset.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 select-none grayscale-20 group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  
                  {/* Digital identification label bottom of photo */}
                  <div className="absolute bottom-2 left-3 font-mono text-[9px] text-slate-500 flex items-center gap-1.5">
                    <span className="text-[#0072ff]">ID:</span> {asset.creatorSymbol}
                  </div>
                </div>

                {/* Description details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-tight group-hover:text-orange-400 transition-colors uppercase font-display block mb-1">
                      {asset.name}
                    </h3>
                    <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                      {asset.tagline}
                    </p>
                  </div>

                  {/* Financial core indicators */}
                  <div className="mt-4 pt-3 border-t border-slate-800/40 grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase block">Giá trị thẩm định</span>
                      <span className="text-xs text-slate-300 font-semibold">{formatMoney(asset.estimatedValue)}<sup>{asset.currency}</sup></span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase block">Số bước giá</span>
                      <span className="text-xs text-sky-400 font-bold block">{asset.totalBids} lượt trả</span>
                    </div>
                  </div>

                  {/* Live countdown */}
                  <div className="mt-4 bg-black/60 border border-slate-900 rounded-lg p-2 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className="flex items-center gap-1 text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-orange-500" /> Kích hoạt sau:
                    </span>
                    <span className="font-bold text-white text-glow-gold">
                      {formatTime(asset.timeLeftSeconds)}
                    </span>
                  </div>

                  {/* Pricing dynamic section (Binance layout block style) */}
                  <div className="mt-4 bg-[#0a0a0c] border border-orange-500/10 hover:border-orange-500/20 p-2.5 rounded-lg flex items-center justify-between">
                    <div>
                      <span className="text-[8px] font-mono text-orange-500 tracking-wider block">GIÁ ĐẶT KHỞI ĐIỂM</span>
                      <span className="text-xs font-mono font-bold text-glow-orange text-orange-400">
                        {formatMoney(asset.currentBid)} <sup>{asset.currency}</sup>
                      </span>
                    </div>
                    
                    {/* Simulated live bid button! */}
                    <button
                      onClick={() => handleSimulatedBid(asset.id)}
                      disabled={isCurrentlyBidding}
                      className={`font-mono text-[9px] font-extrabold uppercase py-2 px-3 rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                        isCurrentlyBidding 
                          ? "bg-orange-500 text-black animate-pulse" 
                          : "bg-white hover:bg-orange-400 hover:text-black text-black"
                      }`}
                    >
                      <Gavel className="w-3 h-3" />
                      {isCurrentlyBidding ? "Bidding..." : "Đặt Giá Giả Lập"}
                    </button>
                  </div>
                </div>

                {/* Absolute status box decoration */}
                <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#0072ff] to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </div>
  );
}
