import React, { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, ShieldCheck, Users, Lock, Tags, Monitor, Smartphone, Watch, Camera, Bike, Sparkles, Trophy } from "lucide-react";

interface StageItem {
  id: string;
  name: string;
  title: string;
  description: string;
  value: string;
  icon: ReactNode;
  positionClass: string;
}

export default function PodiumStage() {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  // Pillars from the reference image in premium layout
  const pillars = [
    {
      icon: <Zap className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />,
      title: "REALTIME BID",
      desc: "Giá cập nhật từng giây",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />,
      title: "MINH BẠCH",
      desc: "Công khai rõ ràng",
    },
    {
      icon: <Users className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />,
      title: "CỘNG ĐỒNG",
      desc: "Hàng nghìn người tham gia",
    },
    {
      icon: <Lock className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />,
      title: "AN TOÀN",
      desc: "Xác minh & bảo vệ giao dịch",
    },
    {
      icon: <Tags className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />,
      title: "ĐA DẠNG",
      desc: "Nhiều sản phẩm giá trị",
    },
  ];

  // Stage assets represented as premium luxury electronics and luxury products (from the reference photo basis)
  const stageItems: StageItem[] = [
    {
      id: "laptop",
      name: "DCAuction Terminal",
      title: "Hệ Thống Thiết Bị Đầu Cuối",
      description: "Hạ tầng phần mềm độ trễ cực thấp (Sub-millisecond latency) kết nối trực tiếp các sàn môi giới.",
      value: "99.99% Uptime",
      icon: <Monitor className="w-10 h-10 text-orange-400" />,
      positionClass: "bottom-12 left-1/2 -translate-x-1/2 z-30"
    },
    {
      id: "phone",
      name: "DCAuction Mobile App",
      title: "Ứng Dụng Đấu Giá Mobile",
      description: "Phát trực tiếp diễn biến phiên, đẩy thông báo đẩy thông minh tức thì khi phát hiện người trả giá cao hơn.",
      value: "iOS / Android Native",
      icon: <Smartphone className="w-7 h-7 text-sky-400" />,
      positionClass: "bottom-16 left-[22%] md:left-[28%] z-40"
    },
    {
      id: "watch",
      name: "Luxury Watches Collection",
      title: "Bộ Sưu Tập Đồng Hồ Thụy Sĩ",
      description: "Cơ chế kiểm duyệt chuẩn chỉnh từ các chuyên gia Thụy Sĩ kết hợp công nghệ thẩm định ảnh chụp AI.",
      value: "Thẩm Định 100%",
      icon: <Watch className="w-6 h-6 text-gold-400 animate-pulse" />,
      positionClass: "bottom-20 left-[35%] md:left-[38%] z-40"
    },
    {
      id: "motorcycle",
      name: "Luxury Vehicles Line",
      title: "Phương Tiện & Xe Siêu Sang",
      description: "Cổng thanh toán cam kết ký quỹ an toàn tuyệt đối trước khi mở quyền đấu giá xe sang quốc tế.",
      value: "Ký Quỹ Blockchain",
      icon: <Bike className="w-8 h-8 text-neutral-200" />,
      positionClass: "bottom-16 right-[22%] md:right-[28%] z-40"
    },
    {
      id: "camera",
      name: "Digital Artwork & Optics",
      title: "Nhiếp Ảnh & Đồ Độc Bản",
      description: "Thế giới của các hiện vật sưu tầm, thiết bị điện tử siêu cao cấp và đồ hiệu phiên bản đặc biệt giới hạn.",
      value: "Độc Bản Luxury",
      icon: <Camera className="w-7 h-7 text-gold-400" />,
      positionClass: "bottom-16 right-[35%] md:right-[38%] z-40"
    }
  ];

  return (
    <div className="flex flex-col items-center w-full relative z-10 py-12">
      {/* 1. Core pillars representing the 5 golden/orange circle features in style of the image */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-5xl w-full px-4 mb-20 relative z-20">
        {pillars.map((pil, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.03 }}
            className="group flex flex-col items-center text-center p-4 rounded-xl border border-white/[0.04] bg-black/40 backdrop-blur-md relative overflow-hidden"
          >
            {/* Glowing circle border */}
            <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="w-11 h-11 rounded-full flex items-center justify-center bg-black border border-orange-500/30 group-hover:border-orange-500/80 box-glow-orange transition-all duration-300 mb-2.5">
              {pil.icon}
            </div>

            <h4 className="text-[10px] font-grotesk tracking-[0.18em] text-slate-100 uppercase font-semibold group-hover:text-orange-400 transition-colors leading-none">
              {pil.title}
            </h4>
            <p className="text-[10px] text-slate-400 mt-1.5 max-w-[150px] font-sans leading-relaxed">
              {pil.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* 2. Interactive 3D Glowing Podium/Stage */}
      <div className="w-full max-w-4xl h-[340px] relative flex justify-center items-end mt-1 px-4 select-none">
        
        {/* Soft backlighting */}
        <div className="absolute inset-x-0 bottom-24 h-[120px] bg-gradient-to-t from-orange-500/10 to-transparent blur-2xl rounded-full" />

        {/* Floating background rays/lines pointing to stage */}
        <div className="absolute bottom-16 h-36 w-1 hover:w-2 bg-gradient-to-t from-orange-500/80 to-transparent left-[15%] md:left-[25%] opacity-20" />
        <div className="absolute bottom-16 h-48 w-1 hover:w-2 bg-gradient-to-t from-orange-500/80 to-transparent right-[15%] md:right-[25%] opacity-20" />

        {/* Podium Base - Metallic Circle Plate Rings (styled precisely like the image layers) */}
        <div className="absolute bottom-2 w-[85%] md:w-[70%] max-w-[620px] h-32 bg-gradient-to-b from-[#0c0c0e] to-[#010102] rounded-[100%] border-t-2 border-orange-500/70 box-glow-orange flex items-center justify-center overflow-visible shadow-2xl shadow-orange-500/10">
          
          {/* Internal glowing ring */}
          <div className="absolute top-2 w-[98%] h-[24px] bg-transparent rounded-[100%] border-t-[1.5px] border-orange-500/30 pointer-events-none" />
          
          {/* Golden ring concentric circle 1 */}
          <div className="absolute bottom-4 w-[90%] h-[80%] rounded-[100%] border-[1px] border-orange-500/15 pointer-events-none" />
          {/* Golden ring concentric circle 2 */}
          <div className="absolute bottom-10 w-[70%] h-[70%] rounded-[100%] border-[2px] border-orange-400/20 pointer-events-none" />
          {/* Small ring */}
          <div className="absolute bottom-1 w-[96%] h-[88%] rounded-[100%] border-[0.5px] border-sky-400/10 pointer-events-none" />
        </div>

        {/* Extra lower rim black step of the stage */}
        <div className="absolute bottom-0 w-[95%] md:w-[80%] max-w-[700px] h-24 bg-gradient-to-b from-[#0d0d0f] to-[#040405] rounded-[100%] border-t border-white/[0.04] -z-10" />

        {/* 3. Render Stage Items (Realistic High-Concept Floating representation) */}
        {stageItems.map((item) => (
          <motion.div
            key={item.id}
            className={`absolute ${item.positionClass} cursor-pointer group`}
            whileHover={{ scale: 1.12, y: -8 }}
            onClick={() => setActiveItem(activeItem === item.id ? null : item.id)}
          >
            {/* Click Indicator pulse */}
            <div className="absolute -inset-2 bg-orange-400/20 rounded-full filter blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Visual Glass Box around item */}
            <div className="relative rounded-xl p-3 border border-white/[0.06] bg-[#0c0c0e]/80 backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-300 group-hover:border-orange-500/60 shadow-lg">
              
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-neutral-900 to-black border border-neutral-800/80 mb-1.5 transition-colors group-hover:border-orange-500/30">
                {item.icon}
              </div>

              <span className="text-[9px] font-mono text-orange-400 tracking-wider">
                {item.name}
              </span>

              {/* Little glowing crown tag for luxury Watch */}
              {item.id === "watch" && (
                <span className="absolute -top-1.5 -right-1.5 bg-yellow-500 text-black px-1.5 py-0.5 rounded text-[7px] font-bold tracking-[0.14em] uppercase flex items-center gap-0.5 shadow-md">
                  <Sparkles className="w-2 h-2 fill-current" /> LUX
                </span>
              )}
              {/* Little glowing tag for Vehicles */}
              {item.id === "motorcycle" && (
                <span className="absolute -top-1.5 -left-1.5 bg-sky-500 text-white px-1.5 py-0.5 rounded text-[7px] font-bold tracking-[0.14em] uppercase flex items-center gap-0.5 shadow-md">
                  <Trophy className="w-2 h-2" /> SUP-XE
                </span>
              )}
            </div>

            {/* Simulated shadow */}
            <div className="w-12 h-1.5 bg-black/50 blur-sm rounded-full mx-auto mt-2 opacity-50" />
          </motion.div>
        ))}

        {/* Hover Hint Overlay */}
        <div className="absolute bottom-[110px] left-1/2 -translate-x-1/2 text-center pointer-events-none z-50">
          <span className="text-[9px] tracking-[0.2em] text-slate-400 uppercase font-mono bg-[#0c0c0e]/95 px-3 py-1.5 rounded border border-white/[0.05] shadow-xl">
            CHẠM CHỌN THIẾT BỊ ĐỂ XEM CHI TIẾT ĐẶC QUYỀN
          </span>
        </div>
      </div>

      {/* 4. Active Device Interactive Explanations Display */}
      <div className="w-full max-w-2xl px-4 mt-8">
        <AnimatePresence mode="wait">
          {activeItem ? (
            stageItems.filter(x => x.id === activeItem).map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                className="p-6 rounded-xl border border-white/[0.06] bg-gradient-to-r from-orange-950/10 via-black to-[#0c0c0e] backdrop-blur-md text-slate-200 relative shadow-2xl"
              >
                {/* Close Button x */}
                <button 
                  onClick={(e) => { e.stopPropagation(); setActiveItem(null); }}
                  className="absolute top-4 right-4 text-slate-500 hover:text-white font-mono text-[10px] tracking-widest p-1 uppercase"
                >
                  [ Đóng ]
                </button>

                <div className="flex items-center gap-3.5 mb-3.5">
                  <div className="p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-[9px] font-mono tracking-[0.2em] text-sky-400 uppercase block leading-none mb-1">
                      ĐẶC TÍNH CÔNG NGHỆ DCAUCTION
                    </span>
                    <h3 className="text-lg font-bold font-display text-white mt-1 leading-none">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
                  {item.description}
                </p>

                <div className="mt-4 pt-3.5 border-t border-white/[0.04] flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-500">Thông số hạ tầng:</span>
                  <span className="text-orange-450 font-bold bg-orange-500/5 px-2.5 py-0.5 rounded border border-orange-500/15">
                    {item.value}
                  </span>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-5 rounded-xl border border-white/[0.04] bg-black/20 text-center text-xs text-slate-500 font-sans font-light leading-relaxed"
            >
              Hệ thống kết nối trực thăng tự sinh đa nền tảng, cho phép đặt lệnh siêu tốc 1 click (1-tap-bid). Chọn một trong các thành phần trên bệ để trải nghiệm.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
