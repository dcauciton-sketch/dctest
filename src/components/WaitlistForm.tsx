import React, { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, Flame, CheckCircle, Award, Share2, Sparkles, HelpCircle, ArrowRight, RefreshCw, Bell, Shield } from "lucide-react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [votedAssets, setVotedAssets] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [registeredData, setRegisteredData] = useState<{
    email: string;
    phone: string;
    position: number;
    vipLevel: string;
    registeredAt: string;
    securityHash: string;
  } | null>(null);

  // Dynamic system statistics state counters
  const [stats, setStats] = useState({
    activeWaitlist: 46210,
    upcomingAssetsCount: 18,
    totalInterests: 124580,
    totalBidsVND: 418250000000,
  });

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("dc_auction_early_access");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRegisteredData(parsed);
        setIsSubscribed(true);
      } catch (e) {
        console.error(e);
      }
    }

    // Tick up statistics incrementally to give real-time heartbeat feeling
    const interval = setInterval(() => {
      setStats((prev) => {
        const waitlistInc = Math.random() > 0.4 ? Math.floor(Math.random() * 3) + 1 : 0;
        const interestInc = Math.floor(Math.random() * 8) + 2;
        const bidVNDInc = Math.random() > 0.7 ? Math.floor(Math.random() * 50 + 1) * 10000000 : 0;
        return {
          ...prev,
          activeWaitlist: prev.activeWaitlist + waitlistInc,
          totalInterests: prev.totalInterests + interestInc,
          totalBidsVND: prev.totalBidsVND + bidVNDInc,
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Simple robust validation
    if (!email || !email.includes("@")) {
      setErrorMsg("Vui lòng cung cấp địa chỉ Email hợp lệ.");
      return;
    }

    // Phone standard check for VN (10 numbers)
    const normalizedPhone = phone.replace(/\D/g, "");
    if (!normalizedPhone || normalizedPhone.length < 9 || normalizedPhone.length > 11) {
      setErrorMsg("SĐT không hợp lệ. Vui lòng nhập từ 9 - 11 chữ số.");
      return;
    }

    setIsSubmitting(true);

    // Simulate Series A server response delay
    setTimeout(() => {
      const positionNum = stats.activeWaitlist + 1;
      const levels = ["PRIME MEMBER", "ELITE MEMBER", "PREMIUM INVESTOR", "VIP FOUNDER BLACK"];
      const randomLevel = levels[Math.floor(Math.random() * levels.length)];
      const randomHash = "DCA-" + Math.floor(Math.random() * 1000000).toString(16).toUpperCase() + "-" + Math.floor(Date.now() / 1000000).toString(16).toUpperCase();

      const userTicket = {
        email,
        phone,
        position: positionNum,
        vipLevel: randomLevel,
        registeredAt: new Date().toLocaleDateString("vi-VN"),
        securityHash: randomHash
      };

      localStorage.setItem("dc_auction_early_access", JSON.stringify(userTicket));
      setRegisteredData(userTicket);
      setIsSubscribed(true);
      setIsSubmitting(false);

      // Increment stats instantly
      setStats(prev => ({
        ...prev,
        activeWaitlist: prev.activeWaitlist + 1,
        totalInterests: prev.totalInterests + 1
      }));
    }, 1200);
  };

  const handleReset = () => {
    localStorage.removeItem("dc_auction_early_access");
    setRegisteredData(null);
    setIsSubscribed(false);
    setEmail("");
    setPhone("");
  };

  const notifyInterest = () => {
    setStats(prev => ({ ...prev, totalInterests: prev.totalInterests + 1 }));
  };

  return (
    <div id="waitlist-card" className="w-full max-w-4xl mx-auto px-4 py-8">
      
      {/* 3. Realtime Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-center">
        <div className="p-4 rounded-xl border border-slate-800 bg-neutral-950/60 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#0072ff]/50 to-transparent" />
          <p className="text-[10px] tracking-wider font-mono text-slate-500 uppercase">
            Người Đang Chờ
          </p>
          <p className="text-2xl font-extrabold font-display text-sky-400 mt-1 whitespace-nowrap text-glow-blue">
            {stats.activeWaitlist.toLocaleString("vi-VN")}
          </p>
          <span className="text-[9px] text-emerald-400 font-mono flex items-center justify-center gap-1 mt-1 justify-self-center">
            <span className="h-1 w-1 bg-emerald-400 rounded-full animate-ping" />
            + 400% tuần qua
          </span>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-neutral-950/60 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />
          <p className="text-[10px] tracking-wider font-mono text-slate-500 uppercase">
            Sản Phẩm Sắp Đấu
          </p>
          <p className="text-2xl font-extrabold font-display text-orange-400 mt-1 text-glow-orange">
            {stats.upcomingAssetsCount}
          </p>
          <span className="text-[9px] text-orange-300 font-mono mt-1 block">
            Thực thể Độc Bản VIP
          </span>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-neutral-950/60 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />
          <p className="text-[10px] tracking-wider font-mono text-slate-500 uppercase">
            Lượt Quan Tâm
          </p>
          <p className="text-2xl font-extrabold font-display text-yellow-500 mt-1 text-glow-gold">
            {stats.totalInterests.toLocaleString("vi-VN")}
          </p>
          <span className="text-[9px] text-emerald-400 font-mono flex items-center justify-center gap-1 mt-1 justify-self-center">
            <span className="h-1 w-1 bg-emerald-400 rounded-full animate-ping" />
            Live Ticking
          </span>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-neutral-950/60 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
          <p className="text-[10px] tracking-wider font-mono text-slate-500 uppercase">
            Giá Trị Ký Quỹ
          </p>
          <p className="text-lg font-extrabold font-display text-purple-400 mt-1.5 truncate">
            {(stats.totalBidsVND / 1000000000).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} Tỷ đ
          </p>
          <span className="text-[9px] text-purple-300 font-mono mt-1 block">
            Bảo chứng ngân hàng
          </span>
        </div>
      </div>

      {/* Early Access Main Form or Ticket Showcase */}
      <div className="relative border border-orange-500/20 bg-black/65 backdrop-blur-xl rounded-2xl p-6 md:p-10 box-glow-orange overflow-hidden">
        
        {/* Absolute design aesthetic grids */}
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-orange-500/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-sky-500/5 rounded-full filter blur-3xl pointer-events-none" />

        <AnimatePresence mode="wait">
          {!isSubscribed ? (
            <motion.div
              key="waitlist_subscribe_form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-3 py-1 rounded-full text-[10px] uppercase font-mono tracking-widest mb-3">
                  <Flame className="w-3.5 h-3.5 fill-current animate-pulse text-orange-500" /> CỬA NGÕ TRUY CẬP ĐẦU TƯ ĐỘC QUYỀN
                </div>
                <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight font-display text-glow-gold">
                  Đăng Ký Early Access & Nhận Đặc Quyền VIP
                </h2>
                <p className="text-xs md:text-sm text-slate-300 max-w-lg mx-auto mt-2 leading-relaxed">
                  Trở thành những người tiên phong nhận thông báo đẩy thời gian thực và tham gia phiên đấu giá tài sản hữu hạn trị giá hàng tỷ đồng.
                </p>
              </div>

              <form onSubmit={handleRegister} className="max-w-md mx-auto space-y-4">
                
                {/* Email inputs */}
                <div>
                  <label className="block text-[10px] tracking-wider text-slate-400 uppercase font-mono font-bold mb-1 ml-1">
                    Địa chỉ Email nhận Thư Mời VIP
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ten_cua_ban@luxury.com"
                      required
                      className="w-full bg-neutral-900/80 hover:bg-neutral-900 border border-neutral-800 focus:border-orange-500/60 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-600 focus:outline-none transition-all focus:ring-1 focus:ring-orange-500/40"
                    />
                  </div>
                </div>

                {/* Telephone Input */}
                <div>
                  <label className="block text-[10px] tracking-wider text-slate-400 uppercase font-mono font-bold mb-1 ml-1">
                    Số điện thoại liên hệ trực tiếp
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      required
                      className="w-full bg-neutral-900/80 hover:bg-neutral-900 border border-neutral-800 focus:border-orange-500/60 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-600 focus:outline-none transition-all focus:ring-1 focus:ring-orange-500/40"
                    />
                  </div>
                </div>

                {/* Error Box */}
                {errorMsg && (
                  <div className="p-3 bg-red-950/40 border border-red-500/40 text-red-400 rounded-lg text-xs font-mono">
                    ⚠️ {errorMsg}
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:to-orange-400 text-black font-extrabold uppercase tracking-widest text-xs py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-orange-500/10 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-black" />
                      ĐANG XÁC MINH HỒ SƠ...
                    </>
                  ) : (
                    <>
                      Đăng ký truy cập sớm <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[10px] text-center text-slate-500 leading-relaxed max-w-sm mx-auto">
                  Chúng tôi đảm bảo tuyệt mật thông tin liên hệ của VIP và khởi gửi thiệp mời tham dự phiên Live Đấu Giá trực tiếp từ Sotheby's/DCAuction.
                </p>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="waitlist_subscribed_ticket"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center"
            >
              {/* SUCCESS ICON */}
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="text-center mb-6">
                <h3 className="text-lg md:text-2xl font-bold text-white font-display text-glow-gold">
                  Đăng Ký Thành Công! Chào Mừng Hội Viên VIP
                </h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                  Đơn đăng ký của bạn đã được đối soát qua mạng lưới DCAuction. Mã ưu tiên đặc quyền VIP đã được khởi tạo trực tiếp dựa trên SĐT của bạn.
                </p>
              </div>

              {/* HIGH FIDELITY LUXURY DIGITAL TICKET PASS */}
              <div className="max-w-md w-full relative border border-orange-500/30 bg-gradient-to-br from-neutral-900 via-black to-[#130f06] rounded-xl p-6 box-glow-gold shadow-2xl overflow-hidden before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-gradient-to-r before:from-orange-500 before:via-yellow-400 before:to-orange-500">
                
                {/* Visual side-cut notch for coupons */}
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-black rounded-full border border-neutral-800" />
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-black rounded-full border border-neutral-800" />

                <div className="flex justify-between items-start border-b border-orange-500/15 pb-4 mb-4">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-[#0072ff] uppercase block">VIP EARLY PASS</span>
                    <h4 className="text-sm font-extrabold text-white font-display tracking-tight">DCAUCTION PRIVATE APP</h4>
                  </div>
                  <span className="bg-orange-500 text-black px-2 py-0.5 rounded text-[8px] font-black tracking-widest uppercase font-mono">
                    {registeredData?.vipLevel || "ALPHA PRIME"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs font-mono">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">EMAIL</span>
                    <span className="text-slate-200 font-semibold truncate block max-w-[170px]">{registeredData?.email}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">SỐ ĐIỆN THOẠI</span>
                    <span className="text-slate-200 font-semibold block">{registeredData?.phone}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">VỊ TRÍ CHỜ VIP</span>
                    <span className="text-orange-400 font-bold block text-glow-gold">
                      #{registeredData?.position.toLocaleString("vi-VN") || "VIP"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block">NGÀY ĐĂNG KÝ</span>
                    <span className="text-slate-200 block">{registeredData?.registeredAt}</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-orange-500/20 mt-4 pt-4 flex flex-col items-center">
                  <span className="text-[9px] text-slate-500 font-mono text-center uppercase block mb-1">
                    CHỮ KÝ BẢO CHỨNG DCAUCTION CRYTOGRAPHIC
                  </span>
                  <span className="text-[8px] text-slate-400 font-mono bg-black/60 px-3 py-1 rounded text-center border border-neutral-800 font-bold tracking-tight">
                    {registeredData?.securityHash || "DCA-KEY4821B-F93A"}
                  </span>
                </div>

                {/* Extra watermark background text */}
                <div className="absolute -bottom-8 -right-8 text-[48px] font-black text-white/[0.015] font-mono pointer-events-none select-none">
                  DC-AC
                </div>
              </div>

              {/* Action buttons on Ticket */}
              <div className="flex flex-wrap gap-2 justify-center mt-6">
                <button
                  onClick={notifyInterest}
                  className="bg-neutral-900 hover:bg-neutral-800 border border-orange-500/30 text-white font-mono text-[10px] tracking-wider uppercase px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Bell className="w-3.5 h-3.5 text-orange-400 animate-swing" /> Accelate Priority
                </button>
                <button
                  onClick={() => alert("Đã sao chép liên kết giới thiệu VIP của bạn! Chia sẻ để được thăng hạng.")}
                  className="bg-[#0072ff]/10 hover:bg-[#0072ff]/20 border border-[#0072ff]/40 text-sky-400 font-mono text-[10px] tracking-wider uppercase px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" /> Chia sẻ & Thăng Hạng
                </button>
                <button
                  onClick={handleReset}
                  className="bg-slate-950 text-slate-500 hover:text-slate-300 font-mono text-[9px] tracking-wider uppercase px-3 py-2 rounded transition-colors block"
                >
                  Thay đổi SĐT đăng ký
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
