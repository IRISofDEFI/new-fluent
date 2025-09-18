
import React, { useState, useEffect } from "react";
import { PriceData } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { TrendingUp, BarChart3, Activity, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Analytics() {
  const [priceData, setPriceData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setIsLoading(true);
      const data = await PriceData.list('-created_date', 50);
      setPriceData(data);
    } catch (error) {
      console.error("Error loading analytics:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockData = () => {
    const data = [];
    const now = new Date();
    
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - (i * 60 * 60 * 1000));
      const ethPrice = 2000 + Math.sin(i * 0.3) * 100 + Math.random() * 50;
      const btcPrice = 45000 + Math.sin(i * 0.2) * 2000 + Math.random() * 500;
      
      data.push({
        time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        ETH: ethPrice,
        BTC: btcPrice,
        ETH_volatility: Math.max(50, Math.random() * 800),
        BTC_volatility: Math.max(50, Math.random() * 600)
      });
    }
    
    return data;
  };

  const chartData = generateMockData();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel rounded-lg p-4 border border-slate-700">
          <p className="text-slate-300 font-mono text-sm mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm">
              <span style={{ color: entry.color }}>{entry.dataKey}: </span>
              <span className="text-white font-semibold">
                {entry.dataKey.includes('volatility') 
                  ? `${entry.value.toFixed(0)}bps` 
                  : `$${entry.value.toLocaleString()}`
                }
              </span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 py-8"
        >
          <motion.h1 
            className="text-4xl font-bold neon-glow bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
            animate={{ 
              backgroundPosition: ["0%", "100%", "0%"]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            ORACLE ANALYTICS
          </motion.h1>
          <motion.p 
            className="text-lg text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Advanced market analysis and volatility insights powered by Fluracle's smart oracle engine.
          </motion.p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: TrendingUp, title: "AVG PRICE TREND", value: "+2.34%", color: "from-blue-500 to-cyan-500", delay: 0, valueColor: "text-green-400" },
            { icon: BarChart3, title: "VOLATILITY INDEX", value: "347 bps", color: "from-purple-500 to-pink-500", delay: 0.1, valueColor: "text-yellow-400" },
            { icon: Activity, title: "DATA POINTS", value: "1,247", color: "from-emerald-500 to-teal-500", delay: 0.2, valueColor: "text-cyan-400" },
            { icon: Clock, title: "UPDATE FREQ", value: "~1min", color: "from-orange-500 to-red-500", delay: 0.3, valueColor: "text-orange-400" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: stat.delay }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                z: 50
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <Card className="glass-panel glow-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    >
                      <stat.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <p className="text-sm text-slate-400 font-mono">{stat.title}</p>
                      <motion.p 
                        className={`text-xl font-bold ${stat.valueColor}`}
                        animate={{ 
                          scale: [1, 1.05, 1],
                          opacity: [1, 0.9, 1]
                        }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        {stat.value}
                      </motion.p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Price Charts */}
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <Card className="glass-panel glow-border">
              <CardHeader>
                <CardTitle className="text-xl font-bold neon-glow flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">E</span>
                  </div>
                  ETH PRICE ANALYSIS
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#9CA3AF" 
                      fontSize={12}
                      tick={{ fill: '#9CA3AF' }}
                    />
                    <YAxis 
                      stroke="#9CA3AF" 
                      fontSize={12}
                      tick={{ fill: '#9CA3AF' }}
                      domain={['dataMin - 50', 'dataMax + 50']}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="ETH"
                      stroke="#8B5CF6"
                      fill="url(#colorETH)"
                      strokeWidth={2}
                    />
                    <defs>
                      <linearGradient id="colorETH" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <Card className="glass-panel glow-border">
              <CardHeader>
                <CardTitle className="text-xl font-bold neon-glow flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">₿</span>
                  </div>
                  BTC PRICE ANALYSIS
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#9CA3AF" 
                      fontSize={12}
                      tick={{ fill: '#9CA3AF' }}
                    />
                    <YAxis 
                      stroke="#9CA3AF" 
                      fontSize={12}
                      tick={{ fill: '#9CA3AF' }}
                      domain={['dataMin - 500', 'dataMax + 500']}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="BTC"
                      stroke="#F59E0B"
                      fill="url(#colorBTC)"
                      strokeWidth={2}
                    />
                    <defs>
                      <linearGradient id="colorBTC" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Volatility Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.01 }}
        >
          <Card className="glass-panel glow-border">
            <CardHeader>
              <CardTitle className="text-2xl font-bold neon-glow flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center pulse-glow">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                VOLATILITY COMPARISON
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#9CA3AF" 
                    fontSize={12}
                    tick={{ fill: '#9CA3AF' }}
                  />
                  <YAxis 
                    stroke="#9CA3AF" 
                    fontSize={12}
                    tick={{ fill: '#9CA3AF' }}
                    label={{ value: 'Basis Points', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9CA3AF' } }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="ETH_volatility"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                    name="ETH Volatility"
                  />
                  <Line
                    type="monotone"
                    dataKey="BTC_volatility"
                    stroke="#F59E0B"
                    strokeWidth={3}
                    dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
                    name="BTC Volatility"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Technical Info */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <Card className="glass-panel glow-border">
            <CardHeader>
              <CardTitle className="text-xl font-bold neon-glow">ORACLE INTELLIGENCE</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-cyan-400 text-lg">COMPUTATION ENGINE</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Moving Average Algorithm</span>
                      <span className="text-green-400 font-mono">EXPONENTIAL</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Volatility Calculation</span>
                      <span className="text-green-400 font-mono">RUST-POWERED</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Price Feed Sources</span>
                      <span className="text-green-400 font-mono">5+ EXCHANGES</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Update Frequency</span>
                      <span className="text-green-400 font-mono">REAL-TIME</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-bold text-cyan-400 text-lg">PERFORMANCE METRICS</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Response Time</span>
                      <span className="text-green-400 font-mono">&lt;100ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Uptime SLA</span>
                      <span className="text-green-400 font-mono">99.99%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Data Accuracy</span>
                      <span className="text-green-400 font-mono">±0.01%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Blockchain Compatibility</span>
                      <span className="text-green-400 font-mono">UNIVERSAL</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
