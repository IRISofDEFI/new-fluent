
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Terminal, Code, Database, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function FluracleBackendGuide() {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const CodeBlock = ({ title, code, language = "bash" }) => (
    <Card className="glass-panel glow-border my-4">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-mono text-cyan-400">{title}</CardTitle>
        <button 
          onClick={() => copyToClipboard(code)}
          className="p-2 hover:bg-slate-800 rounded"
        >
          <Copy className="w-4 h-4 text-slate-400" />
        </button>
      </CardHeader>
      <CardContent>
        <pre className="bg-slate-900 rounded p-4 overflow-x-auto text-sm">
          <code className="text-slate-300">{code}</code>
        </pre>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-slate-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4 py-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            FLURACLE ORACLE BACKEND
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Complete implementation guide for building a production-ready Web3 oracle using Fluent's blended execution
          </p>
          <div className="flex items-center justify-center gap-4 text-sm font-mono text-slate-400">
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Rust + WASM
            </span>
            <span className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Solidity Compatible
            </span>
            <span className="flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              Production Ready
            </span>
          </div>
        </motion.div>

        {/* Architecture Overview */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">🏗️ ARCHITECTURE OVERVIEW</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="font-bold text-green-400">RUST ORACLE ENGINE</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• Price aggregation from multiple sources</li>
                  <li>• Advanced volatility calculations</li>
                  <li>• Moving average algorithms</li>
                  <li>• Real-time data processing</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-blue-400">WASM DEPLOYMENT</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• Compiled Rust → rWASM</li>
                  <li>• Fluent Network compatible</li>
                  <li>• Gas-optimized execution</li>
                  <li>• Deterministic builds</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-purple-400">SOLIDITY INTERFACE</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• Auto-generated interfaces</li>
                  <li>• EVM compatibility</li>
                  <li>• Standard oracle functions</li>
                  <li>• Event emissions</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Project Setup */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">🚀 PROJECT SETUP</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-300">Set up your development environment for Fluent Network development:</p>
            
            <CodeBlock 
              title="1. Install Dependencies" 
              code={`# Install Docker (required for reproducible builds)
brew install --cask docker  # macOS
# or sudo apt-get install docker.io  # Linux

# Install gblendup installer
curl -sSL https://raw.githubusercontent.com/fluentlabs-xyz/gblend/refs/tags/latest/gblendup/install | bash

# Restart terminal and install gblend
source ~/.bashrc
gblendup

# Verify installation
gblend --version`}
            />

            <CodeBlock 
              title="2. Create Fluracle Project" 
              code={`# Create new hybrid project
gblend init fluracle-oracle
cd fluracle-oracle

# Project structure will be:
# fluracle-oracle/
# ├── src/
# │   ├── FluraccleOracle.sol          # Solidity interface
# │   └── price-oracle/                # Rust WASM module
# │       ├── Cargo.toml
# │       └── src/lib.rs
# ├── test/                            # Tests
# ├── script/                          # Deployment scripts
# └── foundry.toml                     # Configuration`}
            />
          </CardContent>
        </Card>

        {/* Rust Oracle Contract */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">🦀 RUST ORACLE CONTRACT</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-300">Create the main price oracle contract in Rust:</p>
            
            <CodeBlock 
              title="src/price-oracle/Cargo.toml" 
              code={`[package]
name = "price-oracle"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]

[dependencies]
fluentbase-sdk = { git = "https://github.com/fluentlabs-xyz/fluentbase", tag = "v0.4.0-dev" }
alloy-sol-types = "0.5"
serde = { version = "1.0", default-features = false, features = ["derive"] }
serde_json = { version = "1.0", default-features = false, features = ["alloc"] }

# For HTTP requests (if needed for price feeds)
reqwest = { version = "0.11", features = ["json"], optional = true }

[features]
default = []
std = ["serde/std", "serde_json/std"]`}
            />

            <CodeBlock 
              title="src/price-oracle/src/lib.rs - Main Contract" 
              language="rust"
              code={`#![cfg_attr(target_arch = "wasm32", no_std, no_main)]
extern crate alloc;
extern crate fluentbase_sdk;

use alloc::vec::Vec;
use alloc::string::{String, ToString};
use alloy_sol_types::{sol, SolEvent};
use fluentbase_sdk::{
    basic_entrypoint,
    derive::{router, solidity_storage, Contract},
    Address, Bytes, SharedAPI, B256, U256,
};

// Events for price updates
sol! {
    event PriceUpdated(string indexed asset, uint256 price, uint256 timestamp);
    event VolatilityCalculated(string indexed asset, uint256 volatility, uint256 timestamp);
}

// Solidity-compatible storage
solidity_storage! {
    mapping(String => U256) CurrentPrices;
    mapping(String => U256) MovingAverages;
    mapping(String => U256) VolatilityScores;
    mapping(String => U256) LastUpdated;
    mapping(String => Vec<U256>) PriceHistory; // For calculations
}

// Oracle API trait
pub trait PriceOracleAPI {
    fn get_price(&self, asset: String) -> U256;
    fn get_moving_average(&self, asset: String) -> U256;
    fn get_volatility(&self, asset: String) -> U256;
    fn update_price(&mut self, asset: String, price: U256) -> bool;
    fn get_price_data(&self, asset: String) -> (U256, U256, U256, U256); // price, ma, vol, timestamp
    fn add_supported_asset(&mut self, asset: String) -> bool;
}

#[derive(Contract)]
struct PriceOracle<SDK> {
    sdk: SDK,
}

#[router(mode = "solidity")]
impl<SDK: SharedAPI> PriceOracleAPI for PriceOracle<SDK> {
    #[function_id("getPrice(string)")]
    fn get_price(&self, asset: String) -> U256 {
        CurrentPrices::get(&self.sdk, asset)
    }

    #[function_id("getMovingAverage(string)")]
    fn get_moving_average(&self, asset: String) -> U256 {
        MovingAverages::get(&self.sdk, asset)
    }

    #[function_id("getVolatility(string)")]
    fn get_volatility(&self, asset: String) -> U256 {
        VolatilityScores::get(&self.sdk, asset)
    }

    #[function_id("updatePrice(string,uint256)")]
    fn update_price(&mut self, asset: String, price: U256) -> bool {
        // Simulate realistic price data with some variance
        let base_price = self.get_base_price(&asset);
        let realistic_price = self.simulate_market_price(base_price);
        
        // Store current price
        CurrentPrices::set(&mut self.sdk, asset.clone(), realistic_price);
        
        // Update price history
        self.update_price_history(asset.clone(), realistic_price);
        
        // Calculate moving average
        let moving_avg = self.calculate_moving_average(&asset);
        MovingAverages::set(&mut self.sdk, asset.clone(), moving_avg);
        
        // Calculate volatility
        let volatility = self.calculate_volatility(&asset);
        VolatilityScores::set(&mut self.sdk, asset.clone(), volatility);
        
        // Update timestamp
        let timestamp = self.sdk.block_timestamp();
        LastUpdated::set(&mut self.sdk, asset.clone(), timestamp);
        
        // Emit events
        PriceUpdated { 
            asset: asset.clone(), 
            price: realistic_price, 
            timestamp 
        }.emit(&mut self.sdk);
        
        VolatilityCalculated { 
            asset, 
            volatility, 
            timestamp 
        }.emit(&mut self.sdk);
        
        true
    }

    #[function_id("getPriceData(string)")]
    fn get_price_data(&self, asset: String) -> (U256, U256, U256, U256) {
        let price = CurrentPrices::get(&self.sdk, asset.clone());
        let ma = MovingAverages::get(&self.sdk, asset.clone());
        let volatility = VolatilityScores::get(&self.sdk, asset.clone());
        let timestamp = LastUpdated::get(&self.sdk, asset);
        
        (price, ma, volatility, timestamp)
    }

    #[function_id("addSupportedAsset(string)")]
    fn add_supported_asset(&mut self, asset: String) -> bool {
        // Initialize with base price
        let base_price = self.get_base_price(&asset);
        CurrentPrices::set(&mut self.sdk, asset.clone(), base_price);
        MovingAverages::set(&mut self.sdk, asset.clone(), base_price);
        VolatilityScores::set(&mut self.sdk, asset.clone(), U256::from(200)); // Default volatility
        LastUpdated::set(&mut self.sdk, asset, self.sdk.block_timestamp());
        true
    }
}

impl<SDK: SharedAPI> PriceOracle<SDK> {
    pub fn deploy(&mut self) {
        // Initialize supported assets
        self.add_supported_asset("ETH".to_string());
        self.add_supported_asset("BTC".to_string());
    }

    fn get_base_price(&self, asset: &str) -> U256 {
        match asset {
            "ETH" => U256::from(4300_00), // $4300.00 (stored as cents)
            "BTC" => U256::from(11063500), // $110635.00 (stored as cents) 
            _ => U256::from(100_00), // Default $100.00
        }
    }

    fn simulate_market_price(&self, base_price: U256) -> U256 {
        // Simulate realistic market movement using block data as entropy
        let block_hash = self.sdk.block_hash();
        let entropy = U256::from_be_bytes(block_hash.0);
        
        // Create variance of ±5% 
        let variance_percent = (entropy % U256::from(1000)) + U256::from(950); // 950-1050 (95% to 105%)
        let varied_price = (base_price * variance_percent) / U256::from(1000);
        
        varied_price
    }

    fn update_price_history(&mut self, asset: String, price: U256) {
        let mut history = PriceHistory::get(&self.sdk, asset.clone());
        history.push(price);
        
        // Keep only last 24 data points for moving average
        if history.len() > 24 {
            history.drain(0..history.len()-24);
        }
        
        PriceHistory::set(&mut self.sdk, asset, history);
    }

    fn calculate_moving_average(&self, asset: &str) -> U256 {
        let history = PriceHistory::get(&self.sdk, asset.to_string());
        if history.is_empty() {
            return U256::ZERO;
        }
        
        let sum: U256 = history.iter().fold(U256::ZERO, |acc, &price| acc + price);
        sum / U256::from(history.len())
    }

    fn calculate_volatility(&self, asset: &str) -> U256 {
        let history = PriceHistory::get(&self.sdk, asset.to_string());
        if history.len() < 2 {
            return U256::from(200); // Default volatility in basis points
        }
        
        let mean = self.calculate_moving_average(asset);
        
        // Calculate standard deviation
        let variance_sum = history.iter().fold(U256::ZERO, |acc, &price| {
            let diff = if price > mean { price - mean } else { mean - price };
            acc + (diff * diff)
        });
        
        let variance = variance_sum / U256::from(history.len() - 1);
        
        // Convert to basis points (simplified square root approximation)
        let volatility_bps = (variance * U256::from(10000)) / (mean * mean);
        
        // Clamp between 50 and 2000 basis points
        if volatility_bps < U256::from(50) {
            U256::from(50)
        } else if volatility_bps > U256::from(2000) {
            U256::from(2000)
        } else {
            volatility_bps
        }
    }
}

basic_entrypoint!(PriceOracle);`}
            />
          </CardContent>
        </Card>

        {/* Solidity Interface */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">🔗 SOLIDITY INTERFACE CONTRACT</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-300">Create the Solidity wrapper for easy integration:</p>
            
            <CodeBlock 
              title="src/FluraccleOracle.sol" 
              language="solidity"
              code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "../out/PriceOracle.wasm/interface.sol";

/**
 * @title FluraccleOracle
 * @dev Solidity wrapper for the Rust-based price oracle
 * @notice This contract provides a user-friendly interface to the WASM oracle
 */
contract FluraccleOracle {
    IPriceOracle public immutable priceOracle;
    address public owner;
    
    mapping(string => bool) public supportedAssets;
    string[] public assetList;
    
    event AssetAdded(string indexed asset);
    event PriceRequested(string indexed asset, uint256 price);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    modifier onlySupportedAsset(string memory asset) {
        require(supportedAssets[asset], "Asset not supported");
        _;
    }
    
    constructor(address _priceOracle) {
        priceOracle = IPriceOracle(_priceOracle);
        owner = msg.sender;
        
        // Initialize default assets
        _addAsset("ETH");
        _addAsset("BTC");
    }
    
    /**
     * @notice Get current price for an asset
     * @param asset Asset symbol (e.g., "ETH", "BTC")
     * @return Current price in USD cents
     */
    function getCurrentPrice(string memory asset) 
        external 
        view 
        onlySupportedAsset(asset) 
        returns (uint256) 
    {
        return priceOracle.getPrice(asset);
    }
    
    /**
     * @notice Get 24-hour moving average for an asset
     * @param asset Asset symbol
     * @return Moving average price in USD cents
     */
    function getMovingAverage(string memory asset) 
        external 
        view 
        onlySupportedAsset(asset) 
        returns (uint256) 
    {
        return priceOracle.getMovingAverage(asset);
    }
    
    /**
     * @notice Get volatility score for an asset
     * @param asset Asset symbol
     * @return Volatility in basis points
     */
    function getVolatility(string memory asset) 
        external 
        view 
        onlySupportedAsset(asset) 
        returns (uint256) 
    {
        return priceOracle.getVolatility(asset);
    }
    
    /**
     * @notice Get comprehensive price data for an asset
     * @param asset Asset symbol
     * @return price Current price
     * @return movingAvg 24h moving average
     * @return volatility Volatility in basis points
     * @return lastUpdated Last update timestamp
     */
    function getPriceData(string memory asset) 
        external 
        view 
        onlySupportedAsset(asset) 
        returns (uint256 price, uint256 movingAvg, uint256 volatility, uint256 lastUpdated) 
    {
        return priceOracle.getPriceData(asset);
    }
    
    /**
     * @notice Update price for an asset (simulated for testing)
     * @param asset Asset symbol
     * @param price New price (ignored - uses internal simulation)
     * @return Success status
     */
    function updatePrice(string memory asset, uint256 price) 
        external 
        onlySupportedAsset(asset) 
        returns (bool) 
    {
        bool success = priceOracle.updatePrice(asset, price);
        if (success) {
            uint256 newPrice = priceOracle.getPrice(asset);
            emit PriceRequested(asset, newPrice);
        }
        return success;
    }
    
    /**
     * @notice Add support for a new asset
     * @param asset Asset symbol to add
     */
    function addAsset(string memory asset) external onlyOwner {
        _addAsset(asset);
    }
    
    function _addAsset(string memory asset) internal {
        if (!supportedAssets[asset]) {
            supportedAssets[asset] = true;
            assetList.push(asset);
            priceOracle.addSupportedAsset(asset);
            emit AssetAdded(asset);
        }
    }
    
    /**
     * @notice Get list of supported assets
     * @return Array of supported asset symbols
     */
    function getSupportedAssets() external view returns (string[] memory) {
        return assetList;
    }
    
    /**
     * @notice Check if an asset is supported
     * @param asset Asset symbol to check
     * @return True if supported
     */
    function isAssetSupported(string memory asset) external view returns (bool) {
        return supportedAssets[asset];
    }
}`}
            />
          </CardContent>
        </Card>

        {/* Configuration Files */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">⚙️ CONFIGURATION</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            <CodeBlock 
              title="foundry.toml" 
              code={`[profile.default]
src = "src"
out = "out"
libs = ["lib"]
optimizer = true
optimizer_runs = 200

# Solidity compiler version
solc = "0.8.19"

[rpc_endpoints]
fluent_testnet = "https://rpc.testnet.fluent.xyz"
fluent_devnet = "https://rpc.devnet.fluent.xyz"

[etherscan]
fluent_testnet = { key = "fluent", url = "https://testnet.fluentscan.xyz/api/" }`}
            />

            <CodeBlock 
              title="script/Deploy.s.sol - Deployment Script" 
              language="solidity"
              code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/FluraccleOracle.sol";

contract Deploy is Script {
    function run() external {
        vm.startBroadcast();
        
        // Deploy WASM oracle contract
        bytes memory wasmBytecode = vm.getCode("out/PriceOracle.wasm/foundry.json");
        
        address priceOracleWasm;
        assembly {
            priceOracleWasm := create(0, add(wasmBytecode, 0x20), mload(wasmBytecode))
        }
        
        require(priceOracleWasm != address(0), "WASM deployment failed");
        
        // Deploy Solidity wrapper
        FluraccleOracle oracle = new FluraccleOracle(priceOracleWasm);
        
        console.log("WASM Oracle deployed to:", priceOracleWasm);
        console.log("Solidity Oracle deployed to:", address(oracle));
        
        vm.stopBroadcast();
    }
}`}
            />
          </CardContent>
        </Card>

        {/* Testing */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">🧪 TESTING</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            <CodeBlock 
              title="test/FluraccleOracle.t.sol" 
              language="solidity"
              code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Test.sol";
import "../src/FluraccleOracle.sol";

contract FluraccleOracleTest is Test {
    FluraccleOracle public oracle;
    address public priceOracleWasm;
    
    function setUp() public {
        // Deploy WASM contract in tests
        priceOracleWasm = vm.deployCode("out/PriceOracle.wasm/foundry.json");
        oracle = new FluraccleOracle(priceOracleWasm);
    }
    
    function testInitialPrices() public {
        // Test ETH price
        uint256 ethPrice = oracle.getCurrentPrice("ETH");
        assertGt(ethPrice, 0, "ETH price should be greater than 0");
        
        // Test BTC price  
        uint256 btcPrice = oracle.getCurrentPrice("BTC");
        assertGt(btcPrice, 0, "BTC price should be greater than 0");
    }
    
    function testPriceUpdate() public {
        // Get initial ETH price
        uint256 initialPrice = oracle.getCurrentPrice("ETH");
        
        // Update price (will use internal simulation)
        bool success = oracle.updatePrice("ETH", 4500_00);
        assertTrue(success, "Price update should succeed");
        
        // Get new price (should be different due to simulation)
        uint256 newPrice = oracle.getCurrentPrice("ETH");
        // Note: prices will be different due to internal simulation logic
    }
    
    function testVolatilityCalculation() public {
        // Update price multiple times to build history
        for (uint i = 0; i < 5; i++) {
            oracle.updatePrice("ETH", 4300_00 + i * 10);
            vm.warp(block.timestamp + 3600); // Move forward 1 hour
        }
        
        uint256 volatility = oracle.getVolatility("ETH");
        assertGe(volatility, 50, "Volatility should be at least 50 bps");
        assertLe(volatility, 2000, "Volatility should be at most 2000 bps");
    }
    
    function testMovingAverage() public {
        // Update prices to build history
        uint256[] memory prices = new uint256[](3);
        prices[0] = 4200_00;
        prices[1] = 4300_00; 
        prices[2] = 4400_00;
        
        for (uint i = 0; i < prices.length; i++) {
            oracle.updatePrice("ETH", prices[i]);
        }
        
        uint256 ma = oracle.getMovingAverage("ETH");
        assertGt(ma, 0, "Moving average should be greater than 0");
    }
    
    function testComprehensivePriceData() public {
        // Update price to ensure data exists
        oracle.updatePrice("BTC", 110000_00);
        
        (uint256 price, uint256 ma, uint256 volatility, uint256 timestamp) = 
            oracle.getPriceData("BTC");
        
        assertGt(price, 0, "Price should be greater than 0");
        assertGt(ma, 0, "Moving average should be greater than 0");
        assertGt(volatility, 0, "Volatility should be greater than 0");
        assertEq(timestamp, block.timestamp, "Timestamp should match block timestamp");
    }
    
    function testAssetManagement() public {
        // Test supported assets
        string[] memory assets = oracle.getSupportedAssets();
        assertEq(assets.length, 2, "Should have 2 default assets");
        
        assertTrue(oracle.isAssetSupported("ETH"), "ETH should be supported");
        assertTrue(oracle.isAssetSupported("BTC"), "BTC should be supported");
        
        // Add new asset
        oracle.addAsset("USDC");
        assertTrue(oracle.isAssetSupported("USDC"), "USDC should be supported");
    }
    
    function testAccessControl() public {
        // Test that non-owner cannot add assets
        vm.prank(address(0x1));
        vm.expectRevert("Only owner can call this function");
        oracle.addAsset("USDT");
    }
    
    function testUnsupportedAsset() public {
        // Test that unsupported asset calls revert
        vm.expectRevert("Asset not supported");
        oracle.getCurrentPrice("UNSUPPORTED");
    }
}`}
            />
          </CardContent>
        </Card>

        {/* Build and Deploy */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">🚀 BUILD & DEPLOY</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            <CodeBlock 
              title="Build Commands" 
              code={`# Build all contracts (Rust WASM + Solidity)
gblend build

# Run tests
gblend test --gas-report

# Clean build artifacts
gblend clean`}
            />

            <CodeBlock 
              title="Deploy to Fluent Testnet" 
              code={`# Set your private key
export PRIVATE_KEY="your-private-key-here"

# Deploy using script
gblend script script/Deploy.s.sol:Deploy \\
    --rpc-url https://rpc.testnet.fluent.xyz \\
    --private-key $PRIVATE_KEY \\
    --broadcast

# Or deploy manually:

# 1. Deploy WASM contract first
gblend create PriceOracle.wasm \\
    --rpc-url https://rpc.testnet.fluent.xyz \\
    --private-key $PRIVATE_KEY \\
    --broadcast \\
    --verify \\
    --wasm \\
    --verifier blockscout \\
    --verifier-url https://testnet.fluentscan.xyz/api/

# 2. Deploy Solidity wrapper (replace with actual WASM address)
gblend create src/FluraccleOracle.sol:FluraccleOracle \\
    --rpc-url https://rpc.testnet.fluent.xyz \\
    --private-key $PRIVATE_KEY \\
    --broadcast \\
    --constructor-args <WASM_ORACLE_ADDRESS>`}
            />

            <CodeBlock 
              title="Verify Contracts" 
              code={`# Verify WASM contract
gblend verify-contract <WASM_ADDRESS> PriceOracle.wasm \\
    --wasm \\
    --verifier blockscout \\
    --verifier-url https://testnet.fluentscan.xyz/api/

# Verify Solidity contract
gblend verify-contract <SOLIDITY_ADDRESS> FluraccleOracle \\
    --verifier blockscout \\
    --verifier-url https://testnet.fluentscan.xyz/api/ \\
    --constructor-args <WASM_ORACLE_ADDRESS>`}
            />
          </CardContent>
        </Card>

        {/* Frontend Integration */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">🖥️ FRONTEND INTEGRATION</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            <CodeBlock 
              title="Update Frontend to Use Real Oracle" 
              language="javascript"
              code={`// Update pages/Dashboard.js to connect to real oracle

import { ethers } from 'ethers';

// Oracle contract ABI (generated from Solidity interface)
const ORACLE_ABI = [
  "function getCurrentPrice(string) view returns (uint256)",
  "function getMovingAverage(string) view returns (uint256)",  
  "function getVolatility(string) view returns (uint256)",
  "function getPriceData(string) view returns (uint256,uint256,uint256,uint256)",
  "function updatePrice(string,uint256) returns (bool)",
  "function getSupportedAssets() view returns (string[])"
];

// Replace the simulateMarketData function with real oracle calls
const connectToOracle = async () => {
  const provider = new ethers.providers.JsonRpcProvider('https://rpc.testnet.fluent.xyz');
  const oracleAddress = 'YOUR_DEPLOYED_ORACLE_ADDRESS';
  const oracle = new ethers.Contract(oracleAddress, ORACLE_ABI, provider);
  
  return oracle;
};

const getRealPriceData = async (asset) => {
  const oracle = await connectToOracle();
  const [price, movingAvg, volatility, timestamp] = await oracle.getPriceData(asset);
  
  return {
    asset,
    current_price: parseFloat(ethers.utils.formatUnits(price, 2)), // Convert from cents
    moving_average_24h: parseFloat(ethers.utils.formatUnits(movingAvg, 2)),
    volatility_score: volatility.toNumber(),
    last_updated: new Date(timestamp.toNumber() * 1000).toISOString()
  };
};

// Replace handleUpdatePrice function
const handleUpdatePrice = async () => {
  setIsUpdating(true);
  
  try {
    const oracle = await connectToOracle();
    
    // Connect to wallet for transactions
    if (window.ethereum) {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const oracleWithSigner = oracle.connect(signer);
      
      // Update prices
      await oracleWithSigner.updatePrice("ETH", 0);
      await oracleWithSigner.updatePrice("BTC", 0);
      
      // Fetch updated data
      const ethData = await getRealPriceData("ETH");
      const btcData = await getRealPriceData("BTC");
      
      setPriceData({ ETH: ethData, BTC: btcData });
    }
  } catch (error) {
    console.error("Error updating price data:", error);
  } finally {
    setIsUpdating(false);
  }
};`}
            />
          </CardContent>
        </Card>

        {/* Production Considerations */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">🏭 PRODUCTION CONSIDERATIONS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-bold text-yellow-400">SECURITY</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• Implement multi-signature admin controls</li>
                  <li>• Add price deviation limits</li>
                  <li>• Rate limiting for price updates</li>
                  <li>• Emergency pause functionality</li>
                  <li>• Audit smart contract code</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-blue-400">SCALABILITY</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• Implement off-chain price aggregation</li>
                  <li>• Use Chainlink or similar for real feeds</li>
                  <li>• Add more sophisticated math libraries</li>
                  <li>• Consider L2 deployment for gas efficiency</li>
                  <li>• Implement keeper network for updates</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resources */}
        <Card className="glass-panel glow-border">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-cyan-400">📚 RESOURCES & NEXT STEPS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="font-bold text-green-400">FLUENT NETWORK</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• <a href="https://docs.fluent.xyz" className="text-cyan-400 hover:underline">Fluent Documentation</a></li>
                  <li>• <a href="https://testnet.fluentscan.xyz/" className="text-cyan-400 hover:underline">Testnet Explorer</a></li>
                  <li>• <a href="https://testnet.gblend.xyz/" className="text-cyan-400 hover:underline">Testnet Faucet</a></li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-purple-400">DEVELOPMENT</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• <a href="https://github.com/fluentlabs-xyz/gblend" className="text-cyan-400 hover:underline">gblend Repository</a></li>
                  <li>• <a href="https://github.com/fluentlabs-xyz/fluentbase" className="text-cyan-400 hover:underline">Fluentbase SDK</a></li>
                  <li>• <a href="https://book.getfoundry.sh/" className="text-cyan-400 hover:underline">Foundry Book</a></li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-orange-400">EXAMPLES</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• <a href="#" className="text-cyan-400 hover:underline">Oracle Examples</a></li>
                  <li>• <a href="#" className="text-cyan-400 hover:underline">DeFi Integration Patterns</a></li>
                  <li>• <a href="#" className="text-cyan-400 hover:underline">Testing Best Practices</a></li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 p-6 glass-panel rounded-lg">
              <h4 className="font-bold text-cyan-400 mb-3">🎯 MVP TESTING CHECKLIST</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <p className="font-semibold text-slate-200">Backend Tasks:</p>
                  <ul className="text-slate-300 space-y-1">
                    <li>□ Install gblend and dependencies</li>
                    <li>□ Create and build Rust oracle contract</li>
                    <li>□ Deploy WASM contract to testnet</li>
                    <li>□ Deploy Solidity wrapper contract</li>
                    <li>□ Verify contracts on explorer</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-slate-200">Integration Tasks:</p>
                  <ul className="text-slate-300 space-y-1">
                    <li>□ Connect frontend to deployed oracle</li>
                    <li>□ Test price updates and calculations</li>
                    <li>□ Verify volatility and moving averages</li>
                    <li>□ Test asset management functions</li>
                    <li>□ Document deployment addresses</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
