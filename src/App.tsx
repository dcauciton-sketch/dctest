/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bell, 
  ChevronDown, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  QrCode, 
  Gavel, 
  ArrowUpRight, 
  ShieldCheck, 
  Globe2 
} from "lucide-react";

// Components
import GlowBackground from "./components/GlowBackground";
import LiveTicker from "./components/LiveTicker";
import PodiumStage from "./components/PodiumStage";
import WaitlistForm from "./components/WaitlistForm";
import AssetShowcase from "./components/AssetShowcase";

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState({
    days: 14,
    hours: 23,
    minutes: 59,
    seconds: 59,
    ms: 99
  });

  // Calculate dynamic countdown values (15 days out)
  useEffect(() => {
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 15);
    launchDate.setHours(launchDate.getHours() + 8);

    const interval = setInterval(() => {
      const now = new Date();
      const distance = launchDate.getTime() - now.getTime();

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      const ms = Math.floor((distance % 1000) / 10);

      setTimeRemaining({ days, hours, minutes, seconds, ms });
    }, 39); // High frequency polling for lightning-fast millisecond roll

    return () => clearInterval(interval);
  }, []);

  const handleScrollToForm = () => {
    // Play a digital sound cue if audio is enabled
    if (soundEnabled) {
      playBeep(440, "sine", 0.08);
    }
    document.getElementById("waitlist-card")?.scrollIntoView({ behavior: "smooth" });
  };

  // Safe synthesizer beep for ultra premium audio feedback
  const playBeep = (freq = 440, type = "sine", duration = 0.1) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.type = type as OscillatorType;
      oscillator.frequency.value = freq;
      
      gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Sound preview is blocked by browser policies until user interacts.");
    }
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans relative overflow-x-hidden selection:bg-orange-500 selection:text-black bg-[#020203]">
      <GlowBackground />

      {/* TOP MINIMAL STATUS BAR */}
      <nav className="relative z-30 border-b border-white/[0.04] bg-black/40 backdrop-blur-md px-4 py-3.5 flex items-center justify-between max-w-7xl mx-auto">
        
        {/* Dynamic network connected tag */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase hidden sm:inline-block">
            SÀN CHỦ DCAUCTION INTERACTIVE PREVIEW
          </span>
          <span className="text-[10px] font-mono tracking-widest text-[#0072ff] uppercase sm:hidden">
            DCAUCTION LIVE
          </span>
        </div>

        {/* Minimal sound status & language badge */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              playBeep(660, "sine", 0.05);
            }}
            className="p-1 px-2.5 rounded bg-neutral-900/60 hover:bg-neutral-900 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Bật/Tắt âm tương tác"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-orange-400" />
                <span className="hidden xs:inline">ÂM THANH: BẬT</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden xs:inline">ÂM THANH: TẮT</span>
              </>
            )}
          </button>
          
          <div className="h-3.5 w-[1px] bg-slate-800" />
          
          <span className="text-[9px] font-mono bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded border border-orange-500/30 uppercase">
            SERVER: TOKYO-A
          </span>
        </div>
      </nav>

      {/* MAIN HERO LAND COMPONENT */}
      <section className="relative z-20 pt-12 pb-6 max-w-6xl mx-auto px-4 flex flex-col items-center">
        
        {/* 1. Brand Logo representation EXACTLY like reference photo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-8"
        >
          {/* Logo Symbol */}
          <div className="relative w-28 h-24 sm:w-32 sm:h-28 flex items-center justify-center">
            <svg viewBox="0 0 200 130" className="w-full h-full select-none">
              <defs>
                <linearGradient id="logoOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fca727" />
                  <stop offset="100%" stopColor="#e15e09" />
                </linearGradient>
              </defs>
              
              {/* Overlocking Letter C */}
              <path 
                d="M 120 15 A 46 46 0 0 1 120 105 L 120 83 A 24 24 0 0 0 120 37 Z" 
                fill="url(#logoOrangeGrad)"
              />
              
              {/* Interlocking Letter D */}
              <path 
                d="M 55 15 L 100 15 C 122 15, 135 30, 135 60 C 135 90, 122 105, 100 105 L 55 105 Z M 75 35 L 94 35 C 104 35, 111 42, 111 60 C 111 78, 104 85, 94 85 L 75 85 Z" 
                fill="#ffffff"
                fillRule="evenodd"
                opacity="0.95"
              />

              {/* Gavel Assembly with crisp cutouts */}
              <g transform="translate(105, 60) rotate(-38)">
                {/* Backdrop dark mask for handle to create clean spacing */}
                <line x1="-60" y1="0" x2="5" y2="0" stroke="#020203" strokeWidth="14" strokeLinecap="round" />
                {/* Backdrop dark mask for mallet head */}
                <rect x="-10" y="-22" width="20" height="44" rx="3" fill="#020203" />
                
                {/* Silver Handle */}
                <line x1="-58" y1="0" x2="0" y2="0" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
                
                {/* Silver Gavel Mallet */}
                <rect x="-7" y="-18" width="14" height="36" rx="1.5" fill="#ffffff" />
                <rect x="-9" y="-20" width="18" height="5" rx="1" fill="#ffffff" />
                <rect x="-9" y="15" width="18" height="5" rx="1" fill="#ffffff" />
              </g>

              {/* Sound Block at the bottom of Gavel */}
              <g transform="translate(0, 0)">
                <rect x="94" y="93" width="40" height="8" rx="2" fill="#020203" />
                <rect x="97" y="96" width="34" height="5" rx="1.5" fill="#ffffff" />
                <rect x="91" y="103" width="46" height="6" rx="1.5" fill="#ffffff" />
              </g>
            </svg>
          </div>

          {/* Typography 'DC AUCTION' & slogan aligned precisely with the photo */}
          <h1 className="text-xl sm:text-2xl font-black tracking-[0.18em] uppercase text-center mt-1 font-display">
            <span className="text-white">DC </span>
            <span className="text-orange-500 font-bold">AUCTION</span>
          </h1>
          <p className="text-[9px] sm:text-[10px] tracking-[0.3em] font-mono text-slate-300 font-bold text-center mt-1.5 uppercase opacity-90">
            GIAO DỊCH CẠNH TRANH – GIÁ TRỊ THẬT
          </p>
        </motion.div>

        {/* 2. Bold metallic COMING SOON headline and Capsule badging */}
        <div className="text-center max-w-4xl px-2">
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-6 inline-flex"
          >
            <div className="py-2 px-8 rounded-full border border-orange-500/35 bg-orange-950/20 hover:bg-orange-950/30 text-[10px] sm:text-xs font-semibold text-orange-400 tracking-[0.22em] flex items-center justify-center gap-2 shadow-xl shadow-orange-500/5 cursor-pointer leading-none uppercase transition-all font-display">
              <span className="h-1 w-1 bg-orange-400 rounded-full opacity-40 shrink-0" />
              <span>SÀN GIAO DỊCH CẠNH TRANH REALTIME</span>
              <span className="h-1 w-1 bg-orange-400 rounded-full opacity-40 shrink-0" />
            </div>
          </motion.div>

          {/* Huge COMING SOON title with deep metallic layers */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative flex flex-wrap items-center justify-center select-none leading-none mt-2 mb-4 text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-display italic uppercase tracking-normal overflow-visible"
          >
            {/* Word 'COMING' styled with white/silver metallic gradient wrapper to avoid clipping */}
            <span className="relative inline-block pb-4 pt-2 px-2 overflow-visible drop-shadow-[0_4px_12px_rgba(255,255,255,0.12)]">
              <span className="bg-gradient-to-b from-[#ffffff] via-[#d6dadc] to-[#787c80] bg-clip-text text-transparent pr-1 sm:pr-3 overflow-visible">
                COMING
              </span>
              {/* Backlight white glow */}
              <span className="absolute inset-0 bg-transparent text-white/5 blur-3xl pointer-events-none filter -z-10 select-none">
                COMING
              </span>
            </span>
            
            {/* Word 'SOON' styled with blazing gold-orange-red metallic gradient wrapper to avoid clipping */}
            <span className="relative inline-block pb-4 pt-2 px-2 overflow-visible drop-shadow-[0_4px_20px_rgba(249,115,22,0.35)]">
              <span className="bg-gradient-to-b from-[#ffebaa] via-[#f7a01b] to-[#dc470a] bg-clip-text text-transparent overflow-visible">
                SOON
              </span>
              {/* Hot neon orange backdrop light glow */}
              <span className="absolute inset-0 bg-transparent text-orange-500/25 blur-3xl pointer-events-none filter -z-10 select-none animate-pulse">
                SOON
              </span>
              {/* Sharp directional light glow */}
              <span className="absolute inset-0 bg-transparent text-amber-500/15 blur-xl pointer-events-none filter -z-10 select-none">
                SOON
              </span>
            </span>
          </motion.div>

          {/* Premium Headline */}
          <motion.h3 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-sora text-neutral-100 tracking-tight mt-8 mb-4 max-w-3xl mx-auto leading-tight"
          >
            DCAuction — Nền tảng đấu giá tài sản thời gian thực cao cấp
          </motion.h3>

          <motion.p 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans font-light"
          >
            Hệ sinh thái thanh khoản tài sản khan hiếm (Siêu xe, Thụy sĩ xa xỉ, Bất động sản trực biển) bảo trợ bởi công nghệ blockchain và đối toán tư pháp toàn diện đột phá lần đầu tiên chào sân Việt Nam.
          </motion.p>
        </div>

        {/* 3. HIGH HIGH-TECH COUNTDOWN CLOCK BOX */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="w-full max-w-2xl mt-11 grid grid-cols-5 gap-2 sm:gap-4 px-2 text-center"
        >
          {/* Days */}
          <div className="bg-gradient-to-b from-[#0a0a0c] to-[#010102] border border-white/[0.05] rounded-xl p-3 sm:p-5 relative overflow-hidden group hover:border-[#ffd276]/30 transition-colors duration-300">
            <span className="text-2xl sm:text-5xl font-bold font-display text-white tracking-wide block text-glow-gold">
              {timeRemaining.days.toString().padStart(2, "0")}
            </span>
            <span className="block text-[8px] sm:text-[10px] font-grotesk text-slate-400 tracking-[0.2em] uppercase mt-2 font-medium">NGÀY</span>
            <div className="absolute top-0 inset-x-0 h-0.5 bg-sky-550 opacity-20 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Hours */}
          <div className="bg-gradient-to-b from-[#0a0a0c] to-[#010102] border border-white/[0.05] rounded-xl p-3 sm:p-5 relative overflow-hidden group hover:border-[#ffd276]/30 transition-colors duration-300">
            <span className="text-2xl sm:text-5xl font-bold font-display text-white tracking-wide block text-glow-gold">
              {timeRemaining.hours.toString().padStart(2, "0")}
            </span>
            <span className="block text-[8px] sm:text-[10px] font-grotesk text-slate-400 tracking-[0.2em] uppercase mt-2 font-medium">GIỜ</span>
            <div className="absolute top-0 inset-x-0 h-0.5 bg-orange-550 opacity-20 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Minutes */}
          <div className="bg-gradient-to-b from-[#0a0a0c] to-[#010102] border border-white/[0.05] rounded-xl p-3 sm:p-5 relative overflow-hidden group hover:border-[#ffd276]/30 transition-colors duration-300">
            <span className="text-2xl sm:text-5xl font-bold font-display text-white tracking-wide block text-glow-gold">
              {timeRemaining.minutes.toString().padStart(2, "0")}
            </span>
            <span className="block text-[8px] sm:text-[10px] font-grotesk text-slate-400 tracking-[0.2em] uppercase mt-2 font-medium">PHÚT</span>
            <div className="absolute top-0 inset-x-0 h-0.5 bg-yellow-550 opacity-20 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Seconds */}
          <div className="bg-gradient-to-b from-[#0a0a0c] to-[#010102] border border-white/[0.05] rounded-xl p-3 sm:p-5 relative overflow-hidden group hover:border-orange-500/30 transition-colors duration-300">
            <span className="text-2xl sm:text-5xl font-bold font-display text-orange-400 block text-glow-orange tracking-wide animate-pulse">
              {timeRemaining.seconds.toString().padStart(2, "0")}
            </span>
            <span className="block text-[8px] sm:text-[10px] font-grotesk text-orange-400/90 tracking-[0.2em] uppercase mt-2 font-medium">GIÂY</span>
            <div className="absolute top-0 inset-x-0 h-0.5 bg-orange-500 opacity-40 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* FAST MILLISECONDS ROW FOR TELEMETRY AMBIENCE */}
          <div className="bg-gradient-to-b from-[#0a0a0c] to-[#010102] border border-white/[0.05] rounded-xl p-3 sm:p-5 relative overflow-hidden group hover:border-sky-500/30 transition-colors duration-300">
            <span className="text-2xl sm:text-5xl font-bold font-display text-sky-450 block text-glow-blue tracking-wide">
              {timeRemaining.ms.toString().padStart(2, "0")}
            </span>
            <span className="block text-[8px] sm:text-[10px] font-grotesk text-sky-400/90 tracking-[0.2em] uppercase mt-2 font-medium">MS</span>
            <div className="absolute top-0 inset-x-0 h-0.5 bg-sky-400 opacity-40 group-hover:opacity-100 transition-opacity" />
          </div>
        </motion.div>

        {/* Ticker / Pulse Activity overlay nested directly in hero layout */}
        <LiveTicker />

        {/* 4. MAIN ACTION CAPSULE CTA MATCHING THE STYLE IN PICTURE */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-10 flex items-center justify-center z-30"
        >
          <div 
            onClick={handleScrollToForm}
            className="group flex flex-row items-center gap-5 bg-orange-950/20 hover:bg-orange-950/30 border-2 border-orange-500/70 p-2.5 pl-7 pr-3.5 rounded-full cursor-pointer transition-all duration-300 shadow-xl shadow-orange-500/5 select-none hover:border-orange-400 hover:scale-[1.02]"
          >
            {/* Custom texts stacked elegantly on left */}
            <div className="flex flex-col text-left">
              <span className="text-orange-400 tracking-[0.18em] font-black text-sm md:text-base font-display leading-none">
                ĐĂNG KÝ NGAY
              </span>
              <span className="text-slate-300 text-[10px] sm:text-xs font-sans font-normal mt-1 leading-none">
                để nhận thông báo sớm nhất!
              </span>
            </div>

            {/* Vertical hairline divider */}
            <div className="h-8 w-[1.5px] bg-orange-500/30" />

            {/* Circular active glowing bell button on right */}
            <div className="w-10 h-10 rounded-full bg-black/60 border border-orange-500/40 group-hover:bg-orange-500 group-hover:text-black hover:border-orange-400 flex items-center justify-center text-orange-400 shadow-inner transition-colors duration-350">
              <Bell className="w-4.5 h-4.5 animate-bounce" />
            </div>
          </div>
        </motion.div>

        {/* Down Indicator */}
        <div 
          onClick={handleScrollToForm}
          className="mt-14 cursor-pointer text-slate-500 hover:text-orange-400 transition-colors flex flex-col items-center gap-1.5 animate-bounce"
        >
          <span className="text-[10px] font-mono tracking-widest">KÉO ĐỂ KHÁM PHÁ CHI TIẾT</span>
          <ChevronDown className="w-5 h-5 text-glow-gold" />
        </div>

      </section>

      {/* DEVICE PORTAL / PODIUM BASE COMPONENT */}
      <section className="relative z-20 bg-gradient-to-b from-[#020203] via-[#09080d]/80 to-[#020203] py-8 border-y border-white/[0.02]">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h3 className="text-[10px] tracking-widest font-mono text-sky-400 uppercase">
            KIẾN TRÚC HẠ TẦNG DCAUCTION
          </h3>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-display uppercase tracking-tight mt-1">
            Thiết Bị Cạnh Tranh Cao Cấp
          </h2>
          <p className="text-xs text-slate-400 mt-1.5 max-w-md mx-auto">
            Hạ tầng đấu giá khép kín đa nền tảng tối ưu hoá băng thông rộng, cho một dòng lệnh khớp chính xác theo phần nghìn giây.
          </p>
        </div>
        <PodiumStage />
      </section>

      {/* DYNAMIC REGISTRATION FORM & SYSTEM METRICS */}
      <section id="registration-section" className="relative z-30 py-8">
        <WaitlistForm />
      </section>

      {/* LUXURY LOTS SHOWCASE */}
      <section id="lots-showcase" className="relative z-20 py-8 bg-[#040405]/50">
        <AssetShowcase />
      </section>

      {/* FAQS METADATA ENHANCER FOR SERIES A FLAVOUR */}
      <section className="relative z-20 py-16 max-w-4xl mx-auto px-4 border-t border-slate-900">
        <div className="text-center mb-10">
          <span className="text-[10px] font-mono text-[#0072ff] uppercase tracking-widest">BẠN CÓ THẮC MẮC?</span>
          <h2 className="text-xl sm:text-3xl font-display font-medium text-white tracking-tight mt-1">Câu Hỏi Thường Gặp</h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-slate-900 bg-neutral-950/60 hover:border-orange-500/20 transition-all">
            <h4 className="text-sm font-bold text-slate-100 font-display">DCAuction là gì và vận hành như thế nào?</h4>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              DCAuction là sàn đấu giá tài sản cao cấp thời gian thực ứng dụng công nghệ độ trễ cực thấp. Người dùng được kết nối thông qua hạ tầng bảo mật cấp cao để đấu quyền sở hữu trực tiếp các tài sản phiên bản hữu hạn có giá trị thực tế cao với sự minh bạch tuyệt đối qua Blockchain Ledger.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-900 bg-neutral-950/60 hover:border-[#0072ff]/30 transition-all">
            <h4 className="text-sm font-bold text-slate-100 font-display">Làm sao để tôi nhận quyền tham gia các phiên đấu giá VIP?</h4>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Bạn hãy điền số điện thoại và email vào form <span className="text-orange-500">Early Access</span> phía trên. Sau khi đăng ký thành công, chúng tôi sẽ cấp một dãy mã PASS VIP duy nhất lưu trữ trên hệ thống để thăng cấp tài khoản của bạn ngay khi nền tảng chính thức khai mở.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-900 bg-neutral-950/60 hover:border-orange-500/20 transition-all">
            <h4 className="text-sm font-bold text-slate-100 font-display">Các tài sản của DCAuction đến từ nguồn bảo chứng nào?</h4>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Mỗi một hiện vật nghệ thuật, siêu xe hay bất động sản đều được bảo chứng thẩm định tư pháp từ tổ chức danh tiếng quốc tế kết hợp bảo chứng ký quỹ ngân hàng liên kết, đảm bảo nguồn gốc pháp lý 100% rõ ràng trước khi đăng danh sách lên sàn đấu giá.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER SOCIAL CHANNELS */}
      <footer className="relative z-30 border-t border-slate-900 bg-black/80 py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 opacity-85 mb-3.5">
            <span className="text-slate-100 font-extrabold uppercase font-display text-sm tracking-[0.2em] text-glow-gold">
              DC <span className="text-orange-500">AUCTION</span>
            </span>
          </div>

          <p className="text-[11px] text-slate-500 font-sans max-w-md mx-auto leading-relaxed">
            © 2026 DCAuction Ltd. Toàn bộ quyền sở hữu trí tuệ được bảo lưu theo hiến chương pháp chế quốc tế. Thiết kế lấy cảm hứng từ cấu trúc Sàn Giao Dịch Cạnh Tranh Realtime cao cấp.
          </p>

          {/* Social Platforms Links replicating reference layout: TikTok, Facebook, YouTube, dcauction.com */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs font-mono text-slate-400">
            <a 
              href="#index" 
              onClick={(e) => { e.preventDefault(); alert("Hệ thống xã hội: Đang tối ưu hoá kênh TikTok DCAuction..."); }}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              TikTok
            </a>
            <span className="text-slate-800">|</span>
            <a 
              href="#index" 
              onClick={(e) => { e.preventDefault(); alert("Hệ thống xã hội: Đang thiết chế kênh Facebook DCAuction..."); }}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              Facebook
            </a>
            <span className="text-slate-800">|</span>
            <a 
              href="#index" 
              onClick={(e) => { e.preventDefault(); alert("Hệ thống xã hội: Đang thiết chế kênh Youtube DCAuction..."); }}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              YouTube
            </a>
            <span className="text-slate-800">|</span>
            <span className="text-glow-orange text-orange-400 flex items-center gap-1">
              <Globe2 className="w-3.5 h-3.5 text-orange-400" /> dcauction.com
            </span>
          </div>

          {/* Security stamp badge */}
          <div className="mt-8 flex items-center gap-1 bg-neutral-900/40 border border-slate-800 px-3 py-1.5 rounded-lg opacity-60">
            <ShieldCheck className="w-4 h-4 text-[#0072ff]" />
            <span className="text-[9px] font-mono tracking-wider text-slate-300">
              SECURE SEC-3 SHIELD ENCRYPTED 256-BIT
            </span>
          </div>

        </div>
      </footer>
    </div>
  );
}
