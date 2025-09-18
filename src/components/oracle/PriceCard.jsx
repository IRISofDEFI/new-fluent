
import React from "react";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function PriceCard({ asset, priceData, isLoading }) {
  if (!priceData && !isLoading) return null;

  const getVolatilityColor = (score) => {
    if (score < 200) return "text-green-400 border-green-400/30 bg-green-400/10";
    if (score < 500) return "text-yellow-400 border-yellow-400/30 bg-yellow-400/10";
    return "text-red-400 border-red-400/30 bg-red-400/10";
  };

  const getVolatilityStatus = (score) => {
    if (score < 200) return "STABLE";
    if (score < 500) return "MODERATE";
    return "VOLATILE";
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };

  const isPositiveChange = priceData?.price_change_24h >= 0;

  return (
    <Card className="glass-panel glow-border hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 group overflow-hidden relative">
      {/* Animated Background Glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration: 3,
          ease: "linear"
        }}
      />
      
      <CardHeader className="pb-3 relative z-10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold neon-glow flex items-center gap-3">
            <motion.div 
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                asset === 'ETH' ? 'bg-gradient-to-br from-purple-500 to-blue-500' : 'bg-gradient-to-br from-orange-500 to-yellow-500'
              }`}
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span className="text-white font-bold text-lg">{asset}</span>
            </motion.div>
            {asset}
          </CardTitle>
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{
              rotate: { duration: 8, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <Activity className="w-5 h-5 text-cyan-400" />
          </motion.div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6 relative z-10">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="h-6 bg-slate-700/50 rounded"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        ) : (
          <>
            {/* Current Price */}
            <div className="space-y-2">
              <p className="text-sm text-slate-400 font-mono uppercase tracking-wider">Current Price</p>
              <div className="flex items-center gap-3">
                <motion.span 
                  className="text-4xl font-bold text-white group-hover:neon-glow transition-all duration-300"
                  animate={{ 
                    textShadow: [
                      "0 0 10px rgba(0, 212, 255, 0.5)",
                      "0 0 20px rgba(0, 212, 255, 0.8)",
                      "0 0 10px rgba(0, 212, 255, 0.5)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {formatPrice(priceData?.current_price || 0)}
                </motion.span>
                {priceData?.price_change_24h !== undefined && (
                  <motion.div 
                    className={`flex items-center gap-1 px-2 py-1 rounded-full ${
                      isPositiveChange ? 'bg-green-400/20 text-green-400' : 'bg-red-400/20 text-red-400'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <motion.div
                      animate={{ y: isPositiveChange ? [-2, 2, -2] : [2, -2, 2] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {isPositiveChange ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    </motion.div>
                    <span className="text-xs font-medium">
                      {Math.abs(priceData.price_change_24h).toFixed(2)}%
                    </span>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Moving Average */}
            {priceData?.moving_average_24h && (
              <motion.div 
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p className="text-sm text-slate-400 font-mono uppercase tracking-wider">24H Moving Average</p>
                <motion.span 
                  className="text-2xl font-semibold text-cyan-400"
                  whileHover={{ scale: 1.05, textShadow: "0 0 10px rgba(6, 182, 212, 0.8)" }}
                >
                  {formatPrice(priceData.moving_average_24h)}
                </motion.span>
              </motion.div>
            )}

            {/* Volatility Score */}
            {priceData?.volatility_score !== undefined && (
              <motion.div 
                className="space-y-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <p className="text-sm text-slate-400 font-mono uppercase tracking-wider">Volatility Analysis</p>
                <div className="flex items-center justify-between">
                  <div>
                    <motion.span 
                      className="text-xl font-bold text-white"
                      animate={{ 
                        textShadow: [
                          "0 0 5px rgba(255, 255, 255, 0.5)",
                          "0 0 15px rgba(255, 255, 255, 0.8)",
                          "0 0 5px rgba(255, 255, 255, 0.5)"
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      {priceData.volatility_score}
                    </motion.span>
                    <span className="text-sm text-slate-400 ml-1">bps</span>
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, type: "spring", delay: 0.6 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Badge className={`font-mono text-xs px-3 py-1 ${getVolatilityColor(priceData.volatility_score)}`}>
                      {getVolatilityStatus(priceData.volatility_score)}
                    </Badge>
                  </motion.div>
                </div>
                
                {/* Animated Volatility Bar */}
                <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                  <motion.div 
                    className={`h-full ${
                      priceData.volatility_score < 200 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                      priceData.volatility_score < 500 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                      'bg-gradient-to-r from-red-400 to-rose-500'
                    }`}
                    initial={{ width: 0 }}
                    animate={{ 
                      width: `${Math.min((priceData.volatility_score / 1000) * 100, 100)}%` 
                    }}
                    transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            )}

            {/* Last Updated */}
            {priceData?.last_updated && (
              <motion.div 
                className="pt-3 border-t border-slate-700/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <p className="text-xs text-slate-500 font-mono">
                  LAST UPDATED: {new Date(priceData.last_updated).toLocaleTimeString()}
                </p>
              </motion.div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
