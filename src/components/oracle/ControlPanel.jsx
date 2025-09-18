import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RefreshCw, Zap, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ControlPanel({ onUpdatePrice, onAssetChange, selectedAsset, isUpdating }) {
  const [lastUpdate, setLastUpdate] = useState(null);

  const handleUpdatePrice = async () => {
    await onUpdatePrice();
    setLastUpdate(new Date());
  };

  return (
    <Card className="glass-panel glow-border">
      <CardHeader>
        <CardTitle className="text-xl font-bold neon-glow flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center pulse-glow">
            <Settings className="w-5 h-5 text-white" />
          </div>
          ORACLE CONTROLS
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Asset Selector */}
        <div className="space-y-3">
          <label className="text-sm text-slate-400 font-mono uppercase tracking-wider">
            SELECT ASSET
          </label>
          <Select value={selectedAsset} onValueChange={onAssetChange}>
            <SelectTrigger className="glass-panel glow-border text-white font-mono">
              <SelectValue placeholder="Choose asset" />
            </SelectTrigger>
            <SelectContent className="glass-panel border-slate-700 bg-slate-900">
              <SelectItem value="ETH" className="text-white hover:bg-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">E</span>
                  </div>
                  ETHEREUM (ETH)
                </div>
              </SelectItem>
              <SelectItem value="BTC" className="text-white hover:bg-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">₿</span>
                  </div>
                  BITCOIN (BTC)
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Update Button */}
        <div className="space-y-3">
          <label className="text-sm text-slate-400 font-mono uppercase tracking-wider">
            PRICE UPDATE
          </label>
          <Button 
            onClick={handleUpdatePrice}
            disabled={isUpdating || !selectedAsset}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-3 rounded-lg glow-border transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/30"
          >
            {isUpdating ? (
              <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
            ) : (
              <Zap className="w-5 h-5 mr-2" />
            )}
            {isUpdating ? 'UPDATING...' : 'UPDATE PRICE'}
          </Button>
        </div>

        {/* Status */}
        <div className="space-y-2 pt-4 border-t border-slate-700/50">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400 font-mono">STATUS</span>
            <span className="text-green-400 font-mono flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              ONLINE
            </span>
          </div>
          {lastUpdate && (
            <p className="text-xs text-slate-500 font-mono">
              LAST UPDATE: {lastUpdate.toLocaleTimeString()}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}