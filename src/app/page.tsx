'use client';
import React, { useState, useEffect } from 'react';
import { Shield, Zap, ArrowRight, Github, Play, X, Mic, Volume2 } from 'lucide-react';
import Image from 'next/image';
import { Navigation } from '@/components/navigation';
import { useTheme } from 'next-themes';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isVideoOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isVideoOpen]);

  // Don't render theme-dependent content until mounted
  if (!mounted) {
    return <div className="min-h-screen bg-background text-foreground">Loading...</div>;
  }

  const content = (
    <div className="min-h-screen bg-background text-foreground flex flex-col lg:h-screen lg:overflow-hidden">
        <Navigation />

        {/* Hero Section - Full Screen */}
        <section className="flex-1 flex flex-col justify-center px-6 sm:px-8 py-8">
          <div className="max-w-6xl mx-auto text-center w-full">
            {/* App Icon */}
            <div className="flex justify-center mb-8 mt-16">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-48 lg:h-48 xl:w-64 xl:h-64 2xl:w-80 2xl:h-80">
                <Image 
                  src="/1024-mac.png"
                  alt="Livcap App Icon"
                  width={128}
                  height={128}
                  className="object-contain w-full h-full"
                />
              </div>
            </div>

            {/* Title and Description */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extralight text-foreground leading-tight mb-4 tracking-tight">
              Privacy First Live Caption Application for macOS
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed font-light max-w-2xl mx-auto">
              Fast, built in public, user privacy first. More features coming soon.
            </p>
            
            {/* Auto-scrolling Banner */}
            <div className="mb-8 overflow-hidden">
              <div className="animate-scroll flex gap-6 whitespace-nowrap">
                <div className="flex gap-6">
                  {/* Performance Card */}
                  <div className="flex-shrink-0 bg-muted/20 backdrop-blur-sm border border-border/30 rounded-2xl p-6 w-[32rem] text-center">
                    <div className="flex items-center justify-center mb-3">
                      <Zap className="w-5 h-5 text-foreground mr-2" />
                      <h3 className="text-foreground font-medium">Performance</h3>
                    </div>
                    <p className="text-muted-foreground text-sm font-light">
                      Optimized for faster transcription with 1.7x word-level lead rate.<br />
                      10% latency reduction compared to macOS built-in captions.
                    </p>
                  </div>
                  
                  {/* Dual Source Card */}
                  <div className="flex-shrink-0 bg-muted/20 backdrop-blur-sm border border-border/30 rounded-2xl p-6 w-[32rem] text-center">
                    <div className="flex items-center justify-center mb-3">
                      <div className="flex items-center mr-2">
                        <Mic className="w-4 h-4 text-foreground mr-1" />
                        <Volume2 className="w-4 h-4 text-foreground" />
                      </div>
                      <h3 className="text-foreground font-medium">Dual Source</h3>
                    </div>
                    <p className="text-muted-foreground text-sm font-light">
                      Capture from microphone input or system audio.<br />
                      Simultaneous dual-source capture coming in v1.1.
                    </p>
                  </div>
                  
                  {/* Open Source & Safe Card */}
                  <div className="flex-shrink-0 bg-muted/20 backdrop-blur-sm border border-border/30 rounded-2xl p-6 w-[32rem] text-center">
                    <div className="flex items-center justify-center mb-3">
                      <Shield className="w-5 h-5 text-foreground mr-2" />
                      <h3 className="text-foreground font-medium">Open Source & Safe</h3>
                    </div>
                    <p className="text-muted-foreground text-sm font-light">
                      MIT licensed with full transparency.<br />
                      Your data stays on your device with local processing only.
                    </p>
                  </div>
                </div>
                
                {/* Duplicate cards for seamless loop */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0 bg-muted/20 backdrop-blur-sm border border-border/30 rounded-2xl p-6 w-[32rem] text-center">
                    <div className="flex items-center justify-center mb-3">
                      <Zap className="w-5 h-5 text-foreground mr-2" />
                      <h3 className="text-foreground font-medium">Performance</h3>
                    </div>
                    <p className="text-muted-foreground text-sm font-light">
                      Optimized for faster transcription with 1.7x word-level lead rate.<br />
                      10% latency reduction compared to macOS built-in captions.
                    </p>
                  </div>
                  
                  <div className="flex-shrink-0 bg-muted/20 backdrop-blur-sm border border-border/30 rounded-2xl p-6 w-[32rem] text-center">
                    <div className="flex items-center justify-center mb-3">
                      <div className="flex items-center mr-2">
                        <Mic className="w-4 h-4 text-foreground mr-1" />
                        <Volume2 className="w-4 h-4 text-foreground" />
                      </div>
                      <h3 className="text-foreground font-medium">Dual Source</h3>
                    </div>
                    <p className="text-muted-foreground text-sm font-light">
                      Capture from microphone input or system audio.<br />
                      Simultaneous dual-source capture coming in v1.1.
                    </p>
                  </div>
                  
                  <div className="flex-shrink-0 bg-muted/20 backdrop-blur-sm border border-border/30 rounded-2xl p-6 w-[32rem] text-center">
                    <div className="flex items-center justify-center mb-3">
                      <Shield className="w-5 h-5 text-foreground mr-2" />
                      <h3 className="text-foreground font-medium">Open Source & Safe</h3>
                    </div>
                    <p className="text-muted-foreground text-sm font-light">
                      MIT licensed with full transparency.<br />
                      Your data stays on your device with local processing only.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Buttons Row */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="https://apps.apple.com/us/app/livcap/id6748108138?mt=12" className="group transition-all duration-300 hover:scale-105">
                <Image
                  src={resolvedTheme === 'dark' 
                    ? '/Download_on_the_Mac_App_Store_Badge_US-UK_RGB_blk_092917.svg'
                    : '/Download_on_the_Mac_App_Store_Badge_US-UK_RGB_wht_092917.svg'
                  }
                  alt="Download on the Mac App Store"
                  width={180}
                  height={45}
                  className="transition-all duration-300 group-hover:opacity-90"
                />
              </a>
              
              <a href="https://github.com/wayne-xyz/Livcap" className="group border border-border text-foreground px-4 py-3 rounded-xl font-light text-sm hover:border-foreground transition-all duration-300 flex items-center">
                <Github className="w-4 h-4 mr-2" />
                Star on GitHub
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="group border border-border text-foreground px-4 py-3 rounded-xl font-light text-sm hover:border-foreground transition-all duration-300 flex items-center"
              >
                <Play className="w-4 h-4 mr-2" />
                Watch demo
              </button>
            </div>
          </div>
        </section>

        {/* Simple Footer Row */}
        <footer className="py-4 px-6 sm:px-8 border-t border-border/20">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-sm text-muted-foreground">
              <a href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="/faq" className="hover:text-foreground transition-colors">FAQ</a>
              <span>© 2025 <a href="https://www.waynej.me/" className="hover:text-foreground transition-colors">Wayne-xyz</a></span>
            </div>
          </div>
        </footer>

        {isVideoOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Demo video"
            onClick={() => setIsVideoOpen(false)}
          >
            <div
              className="relative w-full max-w-5xl mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative pt-[56.25%] rounded-2xl overflow-hidden border border-border bg-black">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube-nocookie.com/embed/-fp2xLChtmE?autoplay=1&rel=0"
                  title="Livcap Demo Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <a
                  href="https://www.youtube.com/watch?v=-fp2xLChtmE&ab_channel=WayneJ."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
                >
                  Open on YouTube
                </a>
                <button
                  type="button"
                  aria-label="Close video"
                  onClick={() => setIsVideoOpen(false)}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground hover:border-foreground"
                >
                  <X className="w-4 h-4" />
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
  );

  return content;
}