

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Activity, BarChart3, Settings } from "lucide-react"; // Removed Zap

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-slate-100">
      <style>
        {`
          :root {
            --glow-color: #00d4ff;
            --accent-color: #00ff88;
            --bg-glass: rgba(15, 23, 42, 0.3);
          }
          
          .glow-border {
            box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
            border: 1px solid rgba(0, 212, 255, 0.5);
          }
          
          .neon-glow {
            text-shadow: 0 0 10px var(--glow-color);
          }
          
          .glass-panel {
            background: var(--bg-glass);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(148, 163, 184, 0.1);
          }
          
          .pulse-glow {
            animation: pulseGlow 2s infinite;
          }
          
          @keyframes pulseGlow {
            0%, 100% { opacity: 0.8; }
            50% { opacity: 1; }
          }
          
          .grid-pattern {
            background-image: 
              linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px);
            background-size: 20px 20px;
          }
        `}
      </style>
      
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 grid-pattern pointer-events-none" />
      
      {/* Header */}
      <header className="relative z-50 border-b border-slate-800/50 glass-panel">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl("Dashboard")} className="flex items-center space-x-4 group">
              <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center glow-border group-hover:shadow-lg group-hover:shadow-purple-500/30 transition-shadow">
                 <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68b71159ca1f54d74dd09c70/22e5a0184_fluentxyz.png" alt="Fluent Logo" className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold neon-glow">FLURACLE</h1>
                <p className="text-xs text-slate-400 font-mono">SMART PRICE ORACLE</p>
              </div>
            </Link>
            
            <nav className="flex items-center space-x-6">
              <Link
                to={createPageUrl("Dashboard")}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  location.pathname === createPageUrl("Dashboard")
                    ? 'glass-panel glow-border'
                    : 'hover:glass-panel hover:glow-border'
                }`}
              >
                <Activity className="w-4 h-4" />
                <span className="font-medium">ORACLE</span>
              </Link>
              <Link
                to={createPageUrl("Analytics")}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  location.pathname === createPageUrl("Analytics")
                    ? 'glass-panel glow-border'
                    : 'hover:glass-panel hover:glow-border'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span className="font-medium">ANALYTICS</span>
              </Link>
              <Link
                to={createPageUrl("BackendGuide")}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  location.pathname === createPageUrl("BackendGuide")
                    ? 'glass-panel glow-border'
                    : 'hover:glass-panel hover:glow-border'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span className="font-medium">BACKEND</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="relative z-10">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 mt-20 border-t border-slate-800/50 glass-panel">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 rounded bg-black flex items-center justify-center border border-slate-700">
                <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68b71159ca1f54d74dd09c70/22e5a0184_fluentxyz.png" alt="Fluent Logo" className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">Fluracle</p>
                <p className="text-xs text-slate-400">Powered by Fluent's Blended Execution</p>
              </div>
            </div>
            <div className="text-sm text-slate-400 font-mono">
              Next-Gen Web3 Oracle • Rust + Solidity
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

