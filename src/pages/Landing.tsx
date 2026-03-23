import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Globe, Bitcoin, Gift, Shield, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';

export default function Landing() {
  const { rates } = useApp();

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="fixed top-0 w-full bg-[#0a0a0a]/80 backdrop-blur-xl z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              FinEx
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              Sign in
            </Link>
            <Link to="/signup">
              <Button className="rounded-full px-6 bg-white text-black hover:bg-zinc-200 font-medium">
                Open Account
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div 
          className="relative z-10 text-center max-w-4xl mx-auto pt-10"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300 mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            FinEx 2.0 is now live
            <ChevronRight className="w-4 h-4 text-zinc-500" />
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]">
            The new standard for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">
              global exchange.
            </span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Trade cryptocurrency, fiat, and gift cards with institutional-grade security, zero hidden fees, and instant settlement.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto rounded-full px-8 h-14 text-base bg-blue-600 hover:bg-blue-700 text-white shadow-[0_0_40px_rgba(37,99,235,0.4)] transition-all hover:shadow-[0_0_60px_rgba(37,99,235,0.6)] border border-blue-500/50">
                Start Trading <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/login" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-8 h-14 text-base border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm">
                View Exchange Rates
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Live Rates Ticker */}
      <div className="border-y border-white/10 bg-white/[0.02] py-4 overflow-hidden flex backdrop-blur-md relative z-10">
        <div className="flex animate-marquee whitespace-nowrap gap-12 px-4 items-center">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#F7931A]/20 flex items-center justify-center">
                  <Bitcoin className="w-5 h-5 text-[#F7931A]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500 font-medium">BTC/USD</span>
                  <span className="text-sm font-mono text-zinc-200">${rates.BTC_USD.toLocaleString()}</span>
                </div>
                <span className="text-xs text-emerald-500 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-sm">+2.4%</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#627EEA]/20 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-[#627EEA] flex items-center justify-center text-[10px] font-bold text-white">E</div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500 font-medium">ETH/USD</span>
                  <span className="text-sm font-mono text-zinc-200">${rates.ETH_USD.toLocaleString()}</span>
                </div>
                <span className="text-xs text-emerald-500 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-sm">+1.2%</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500 font-medium">USD/NGN</span>
                  <span className="text-sm font-mono text-zinc-200">₦{rates.USD_NGN.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Gift className="w-5 h-5 text-purple-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-500 font-medium">Amazon/NGN</span>
                  <span className="text-sm font-mono text-zinc-200">₦{rates.AMAZON_USD_NGN.toLocaleString()}</span>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Bento Grid Features */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            One platform.<br />
            <span className="text-zinc-500">Infinite possibilities.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Large Feature Card */}
          <div className="md:col-span-2 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 rounded-[2rem] p-8 md:p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-110 duration-700" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/30">
                <Bitcoin className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Institutional Crypto Trading</h3>
              <p className="text-zinc-400 text-lg max-w-md leading-relaxed">
                Deep liquidity and tight spreads for BTC, ETH, and USDT. Execute large block trades with zero slippage.
              </p>
            </div>
          </div>

          {/* Small Feature Card 1 */}
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 rounded-[2rem] p-8 relative overflow-hidden group">
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mb-10 transition-transform group-hover:scale-110 duration-700" />
            <div className="relative z-10">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/30">
                <Globe className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Cross-Border Fiat</h3>
              <p className="text-zinc-400 leading-relaxed">
                Instant settlement for USD, GBP, and EUR to NGN at premium parallel market rates.
              </p>
            </div>
          </div>

          {/* Small Feature Card 2 */}
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 rounded-[2rem] p-8 relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-10 -mt-10 transition-transform group-hover:scale-110 duration-700" />
            <div className="relative z-10">
              <div className="w-12 h-12 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30">
                <Gift className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Gift Card Liquidity</h3>
              <p className="text-zinc-400 leading-relaxed">
                Convert Amazon, Steam, and iTunes cards to cash in under 5 minutes.
              </p>
            </div>
          </div>

          {/* Medium Feature Card */}
          <div className="md:col-span-2 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 rounded-[2rem] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 group">
            <div className="flex-1 relative z-10">
              <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                <Shield className="w-6 h-6 text-zinc-300" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Bank-Grade Security</h3>
              <p className="text-zinc-400 leading-relaxed">
                Your assets are protected by industry-leading encryption, multi-signature wallets, and real-time fraud monitoring.
              </p>
            </div>
            <div className="w-full md:w-1/2 h-48 bg-black/50 rounded-2xl border border-white/5 flex items-center justify-center relative overflow-hidden">
               {/* Abstract security visual */}
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
               <Shield className="w-20 h-20 text-zinc-800" />
               <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">$2B+</div>
              <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Quarterly Volume</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">100k+</div>
              <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Active Users</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">&lt;1s</div>
              <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Execution Time</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">99.9%</div>
              <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] pt-20 pb-10 border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-blue-500 fill-blue-500" />
              <span className="text-2xl font-bold text-white tracking-tight">FinEx</span>
            </div>
            <div className="flex gap-8 text-sm text-zinc-500">
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Security</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="mt-10 text-center text-zinc-600 text-sm">
            © 2026 FinEx Technologies Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
