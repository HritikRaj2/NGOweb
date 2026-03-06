import { useState, useRef, useEffect } from "react";
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import MissionVision from '@/components/home/MissionVision';
import ProgramsSection from '@/components/home/ProgramsSection';
import StatsCounter from '@/components/home/StatsCounter';
import NewsEvents from '@/components/home/NewsEvents';

const Index = () => {

  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(true);
  const [muted, setMuted] = useState(true);

  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.play().catch(() => {});
    }
  }, []);

  return (
    <Layout>

      <HeroSection />
      <MissionVision />
      <ProgramsSection />
      <StatsCounter />
      <NewsEvents />

      {visible && (
        <div
          className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-black rounded-xl shadow-2xl z-50 overflow-hidden transition-all duration-300 ${
            expanded
              ? "w-[92vw] sm:w-[500px] lg:w-[720px]"
              : "w-[92vw] sm:w-[420px] lg:w-[360px]"
          }`}
        >

          {/* Header */}
          <div className="flex justify-between items-center bg-ngo-orange text-white px-3 py-2 text-sm font-semibold">

            <span>🎬 Watch Our Story</span>

            <div className="flex gap-2">

              {/* Expand / Minimize */}
              <button
                onClick={() => setExpanded(!expanded)}
                className="bg-white text-black px-2 py-1 rounded hover:bg-gray-200 text-xs sm:text-sm"
              >
                {expanded ? "Minimize" : "Expand"}
              </button>

              {/* Close Button */}
              <button
                onClick={() => setVisible(false)}
                className="bg-red-500 px-2 py-1 rounded hover:bg-red-600 text-xs sm:text-sm"
              >
                ✕
              </button>

            </div>
          </div>

          {/* Video */}
          <div className="relative">

            <video
              ref={videoRef}
              autoPlay
              muted={muted}
              playsInline
              controls={expanded}
              className="w-full aspect-video"
            >
              <source src="/lovable-uploads/video.mp4" type="video/mp4" />
            </video>

            {/* Mute / Unmute Button */}
            <button
              onClick={() => {
                const video = videoRef.current;
                video.muted = !video.muted;
                setMuted(video.muted);
              }}
              className="absolute bottom-3 left-3 bg-black/70 text-white px-3 py-1 rounded text-xs sm:text-sm hover:bg-black"
            >
              {muted ? "🔇 Unmute" : "🔊 Mute"}
            </button>

          </div>

        </div>
      )}

    </Layout>
  );
};

export default Index;
