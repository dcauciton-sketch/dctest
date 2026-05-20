import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ActivityTicker } from "../types";
import { RAW_ACTIVITIES } from "../data";
import { Coins, Flame, UserCheck, Eye, Sparkles } from "lucide-react";

export default function LiveTicker() {
  const [activities, setActivities] = useState<ActivityTicker[]>(RAW_ACTIVITIES);

  useEffect(() => {
    const listSurnames = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Phan", "Vũ", "Đặng", "Bùi", "Đỗ"];
    const listNames = ["Huy", "Nam", "Khánh", "Minh", "Quạt", "Thủy", "Anh", "Long", "Cường", "Trang", "Linh", "Dung", "Thảo"];
    const listAssets = [
      "Porsche 911 GT3 RS",
      "Rolex Cosmograph Daytona",
      "Hermès Birkin Alligator",
      "Bearbrick Karimoku Horizon",
      "Penthouse Sky Villa",
      "Thẻ VIP Kim Cương",
      "Đặc Quyền Đấu Giá Sớm"
    ];

    const generateRandomActivity = (): ActivityTicker => {
      const randomSurname = listSurnames[Math.floor(Math.random() * listSurnames.length)];
      const randomName = listNames[Math.floor(Math.random() * listNames.length)];
      const user = `${randomSurname} ${randomName.charAt(0)}*`;
      const actionTypes: ("placed_bid" | "joined_waitlist" | "viewing_asset" | "unlocked_vip")[] = [
        "placed_bid",
        "joined_waitlist",
        "viewing_asset",
        "unlocked_vip"
      ];
      const action = actionTypes[Math.floor(Math.random() * actionTypes.length)];
      const assetName = listAssets[Math.floor(Math.random() * listAssets.length)];
      
      let amount: number | undefined;
      if (action === "placed_bid") {
        amount = Math.floor(Math.random() * 50 + 5) * 5000000;
      }

      return {
        id: `act_rand_${Date.now()}`,
        user,
        action,
        assetName,
        amount,
        timestamp: "Bây giờ",
      };
    };

    const interval = setInterval(() => {
      const nextActivity = generateRandomActivity();
      setActivities((current) => {
        // Keep unique dynamic items and max 4
        const updated = [nextActivity, ...current.slice(0, 3)];
        return updated;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const getActionStyles = (action: string) => {
    switch (action) {
      case "placed_bid":
        return {
          icon: <Coins className="w-3.5 h-3.5 text-orange-500 animate-pulse" />,
          label: "vừa đặt giá",
          color: "border-orange-500/30 bg-orange-950/20 text-orange-400",
        };
      case "joined_waitlist":
        return {
          icon: <UserCheck className="w-3.5 h-3.5 text-[#0072ff]" />,
          label: "đăng ký Early Access",
          color: "border-sky-500/30 bg-sky-950/20 text-sky-400",
        };
      case "viewing_asset":
        return {
          icon: <Eye className="w-3.5 h-3.5 text-slate-400" />,
          label: "đang quan sát",
          color: "border-slate-800 bg-slate-900/40 text-slate-300",
        };
      case "unlocked_vip":
      default:
        return {
          icon: <Sparkles className="w-3.5 h-3.5 text-gold-500" />,
          label: "nhận đặc quyền",
          color: "border-gold-500/30 bg-gold-950/25 text-gold-400",
        };
    }
  };

  const formatVND = (value: number) => {
    if (value >= 1000000000) {
      return `${(value / 1000000000).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} Tỷ`;
    }
    return `${(value / 1000000).toLocaleString("vi-VN")} Tr`;
  };

  return (
    <div id="live-activity-feed" className="w-full max-w-lg mx-auto px-4 mt-8">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-60"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-400"></span>
          </span>
          <span className="text-[9px] tracking-[0.24em] uppercase font-mono text-slate-400">
            DÒNG HOẠT ĐỘNG THỜI GIAN THỰC
          </span>
        </div>
        <span className="text-[9px] font-mono text-emerald-500/80 uppercase tracking-wider">
          LIVE CONNECTED
        </span>
      </div>

      <div className="h-[120px] overflow-hidden relative">
        {/* Soft mask layers to fade out towards edge */}
        <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-[#020203] to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-[#020203] to-transparent z-10 pointer-events-none" />

        <div className="flex flex-col gap-2 pt-1">
          <AnimatePresence mode="popLayout">
            {activities.map((act) => {
              const styles = getActionStyles(act.action);
              return (
                <motion.div
                  key={act.id}
                  layout
                  initial={{ opacity: 0, y: -15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  className={`flex items-center justify-between border rounded-lg px-3 py-2.5 transition-all text-xs ${styles.color}`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden truncate">
                    <span className="p-1 rounded bg-black/50 border border-slate-900 shrink-0">
                      {styles.icon}
                    </span>
                    <span className="font-semibold text-slate-100 font-mono tracking-tight shrink-0 text-xs">
                      {act.user}
                    </span>
                    <span className="text-slate-450 text-[10px] shrink-0 font-sans tracking-tight">
                      {styles.label}
                    </span>
                    <span className="text-white hover:text-gold-400 font-medium truncate font-sans text-xs">
                      {act.assetName}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 ml-2 shrink-0">
                    {act.amount !== undefined && (
                      <span className="bg-orange-550/10 text-orange-400 px-2 py-0.5 rounded text-[10px] font-mono border border-orange-500/15 font-semibold whitespace-nowrap">
                        +{formatVND(act.amount)}
                      </span>
                    )}
                    <span className="text-[9px] font-mono text-slate-500 whitespace-nowrap tracking-wide">
                      {act.timestamp}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
