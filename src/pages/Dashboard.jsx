
import React, { useState, useEffect } from "react";
import { PriceData } from "@/api/entities";
import { motion } from "framer-motion";
import PriceCard from "../components/oracle/PriceCard";
import ControlPanel from "../components/oracle/ControlPanel";
import MarketOverview from "../components/oracle/MarketOverview";

export default function Dashboard() {
  const [priceData, setPriceData] = useState({});
  const [selectedAsset, setSelectedAsset] = useState("ETH");
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    loadPriceData();
  }, []);

  const loadPriceData = async () => {
    try {
      setIsLoading(true);
      const data = await PriceData.list('-last_updated');
      const dataMap = {};
      data.forEach(item => {
        dataMap[item.asset] = item;
      });
      setPriceData(dataMap);
    } catch (error) {
      console.error("Error loading price data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateMarketData = (asset) => {
    const basePrice = asset === 'ETH' ? 4300 : 110635; // Updated base prices
    const currentPrice = basePrice + (Math.random() - 0.5) * basePrice * 0.1;
    const movingAverage = basePrice + (Math.random() - 0.5) * basePrice * 0.05;
    const volatilityScore = Math.floor(Math.random() * 800) + 100;
    const priceChange = (Math.random() - 0.5) * 10;

    return {
      asset,
      current_price: currentPrice,
      moving_average_24h: movingAverage,
      volatility_score: volatilityScore,
      price_change_24h: priceChange,
      last_updated: new Date().toISOString()
    };
  };

  const handleUpdatePrice = async () => {
    setIsUpdating(true);
    
    try {
      // Simulate data generation for both ETH and BTC
      const ethData = simulateMarketData('ETH');
      const btcData = simulateMarketData('BTC');
      
      // Create or update price data
      const existingEth = await PriceData.filter({ asset: 'ETH' });
      const existingBtc = await PriceData.filter({ asset: 'BTC' });
      
      if (existingEth.length > 0) {
        await PriceData.update(existingEth[0].id, ethData);
      } else {
        await PriceData.create(ethData);
      }
      
      if (existingBtc.length > 0) {
        await PriceData.update(existingBtc[0].id, btcData);
      } else {
        await PriceData.create(btcData);
      }
      
      // Reload data
      await loadPriceData();
      
    } catch (error) {
      console.error("Error updating price data:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-6 py-12"
        >
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-6xl font-bold neon-glow bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
          >
            FLURACLE
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center space-x-3"
          >
             <span className="text-slate-400 font-mono text-sm">POWERED BY</span>
             <motion.img 
               src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68b71159ca1f54d74dd09c70/22e5a0184_fluentxyz.png" 
               alt="Fluent Logo" 
               className="w-7 h-7"
               animate={{ 
                 rotate: [0, 5, -5, 0],
                 scale: [1, 1.1, 1]
               }}
               transition={{
                 duration: 3,
                 repeat: Infinity,
                 ease: "easeInOut"
               }}
             />
             <span className="text-lg font-semibold text-slate-200">Fluent</span>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl text-slate-300 max-w-3xl mx-auto !mt-8"
          >
            Next-generation Web3 price oracle powered by Rust mathematics and Solidity compatibility.
            Real-time crypto prices with advanced volatility analysis.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center justify-center gap-8 text-sm font-mono text-slate-400 pt-4"
          >
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, color: "#00ff88" }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              RUST BACKEND
            </motion.div>
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, color: "#00d4ff" }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              SOLIDITY COMPATIBLE
            </motion.div>
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05, color: "#a855f7" }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              BLENDED EXECUTION
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Price Cards */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: 5,
                  z: 50
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <PriceCard 
                  asset="ETH" 
                  priceData={priceData.ETH} 
                  isLoading={isLoading}
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                whileHover={{ 
                  scale: 1.02,
                  rotateY: -5,
                  z: 50
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <PriceCard 
                  asset="BTC" 
                  priceData={priceData.BTC} 
                  isLoading={isLoading}
                />
              </motion.div>
            </div>
            
            {/* Market Overview */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
              whileHover={{ scale: 1.01 }}
            >
              <MarketOverview 
                ethData={priceData.ETH}
                btcData={priceData.BTC}
              />
            </motion.div>
          </motion.div>

          {/* Control Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-6 space-y-6">
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <ControlPanel 
                  onUpdatePrice={handleUpdatePrice}
                  onAssetChange={setSelectedAsset}
                  selectedAsset={selectedAsset}
                  isUpdating={isUpdating}
                />
              </motion.div>
              
              {/* System Status */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 2 }}
                whileHover={{ scale: 1.02, y: -2 }}
                className="glass-panel glow-border rounded-xl p-6 space-y-4"
              >
                <h3 className="font-bold text-lg neon-glow">SYSTEM STATUS</h3>
                <div className="space-y-3 text-sm">
                  <motion.div 
                    className="flex justify-between items-center"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-slate-400">Oracle Network</span>
                    <span className="text-green-400 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      OPERATIONAL
                    </span>
                  </motion.div>
                  <motion.div 
                    className="flex justify-between items-center"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-slate-400">Price Feeds</span>
                    <span className="text-green-400 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      ACTIVE
                    </span>
                  </motion.div>
                  <motion.div 
                    className="flex justify-between items-center"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-slate-400">Volatility Engine</span>
                    <span className="text-green-400 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      ONLINE
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Technical Specs */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-panel glow-border rounded-xl p-8"
        >
          <motion.h3 
            className="text-2xl font-bold neon-glow mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            TECHNICAL SPECIFICATIONS
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <h4 className="font-bold text-cyan-400">COMPUTATION ENGINE</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <motion.li whileHover={{ x: 5, color: "#00ff88" }}>• Rust-powered mathematical calculations</motion.li>
                <motion.li whileHover={{ x: 5, color: "#00ff88" }}>• Real-time volatility analysis</motion.li>
                <motion.li whileHover={{ x: 5, color: "#00ff88" }}>• Moving average computations</motion.li>
                <motion.li whileHover={{ x: 5, color: "#00ff88" }}>• Sub-100ms response times</motion.li>
              </ul>
            </motion.div>
            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <h4 className="font-bold text-cyan-400">INTEGRATION</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <motion.li whileHover={{ x: 5, color: "#00d4ff" }}>• Solidity-compatible interface</motion.li>
                <motion.li whileHover={{ x: 5, color: "#00d4ff" }}>• Standard oracle functions</motion.li>
                <motion.li whileHover={{ x: 5, color: "#00d4ff" }}>• Web3-ready API endpoints</motion.li>
                <motion.li whileHover={{ x: 5, color: "#00d4ff" }}>• Cross-chain compatibility</motion.li>
              </ul>
            </motion.div>
            <motion.div 
              className="space-y-3"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <h4 className="font-bold text-cyan-400">DATA INSIGHTS</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <motion.li whileHover={{ x: 5, color: "#a855f7" }}>• Price trend analysis</motion.li>
                <motion.li whileHover={{ x: 5, color: "#a855f7" }}>• Volatility scoring (bps)</motion.li>
                <motion.li whileHover={{ x: 5, color: "#a855f7" }}>• Historical comparisons</motion.li>
                <motion.li whileHover={{ x: 5, color: "#a855f7" }}>• Smart contract ready</motion.li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
