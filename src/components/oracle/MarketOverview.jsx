import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Activity, Database } from "lucide-react";

export default function MarketOverview({ ethData, btcData }) {
  const getTotalVolatility = () => {
    const ethVol = ethData?.volatility_score || 0;
    const btcVol = btcData?.volatility_score || 0;
    return ((ethVol + btcVol) / 2).toFixed(0);
  };

  const getMarketStatus = () => {
    const avgVol = getTotalVolatility();
    if (avgVol < 200) return { status: "STABLE", color: "text-green-400" };
    if (avgVol < 500) return { status: "MODERATE", color: "text-yellow-400" };
    return { status: "VOLATILE", color: "text-red-400" };
  };

  const marketStatus = getMarketStatus();

  return (
    <Card className="glass-panel glow-border">
      <CardHeader>
        <CardTitle className="text-xl font-bold neon-glow flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center pulse-glow">
            <Database className="w-5 h-5 text-white" />
          </div>
          MARKET OVERVIEW
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Market Status */}
        <div className="space-y-3">
          <label className="text-sm text-slate-400 font-mono uppercase tracking-wider">
            MARKET STATUS
          </label>
          <div className="flex items-center justify-between">
            <span className={`text-2xl font-bold ${marketStatus.color}`}>
              {marketStatus.status}
            </span>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-slate-400 font-mono">
                AVG VOLATILITY: {getTotalVolatility()}bps
              </span>
            </div>
          </div>
        </div>

        {/* Assets Summary */}
        <div className="space-y-4">
          <label className="text-sm text-slate-400 font-mono uppercase tracking-wider">
            TRACKED ASSETS
          </label>
          
          <div className="grid grid-cols-2 gap-4">
            {ethData && (
              <div className="glass-panel rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500" />
                  <span className="font-mono text-sm">ETH</span>
                </div>
                <p className="text-lg font-bold text-white">
                  ${ethData.current_price?.toLocaleString()}
                </p>
                <p className="text-xs text-slate-400">
                  Vol: {ethData.volatility_score}bps
                </p>
              </div>
            )}
            
            {btcData && (
              <div className="glass-panel rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500" />
                  <span className="font-mono text-sm">BTC</span>
                </div>
                <p className="text-lg font-bold text-white">
                  ${btcData.current_price?.toLocaleString()}
                </p>
                <p className="text-xs text-slate-400">
                  Vol: {btcData.volatility_score}bps
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Oracle Stats */}
        <div className="pt-4 border-t border-slate-700/50 space-y-3">
          <label className="text-sm text-slate-400 font-mono uppercase tracking-wider">
            ORACLE PERFORMANCE
          </label>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-400">Uptime</p>
              <p className="text-green-400 font-mono">99.9%</p>
            </div>
            <div>
              <p className="text-slate-400">Latency</p>
              <p className="text-cyan-400 font-mono">&lt;100ms</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}