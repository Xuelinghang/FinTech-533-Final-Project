import React from 'react';
import { 
  TrendingUp, Activity, ShieldAlert, Clock, 
  Target, CheckCircle, XCircle, AlertTriangle 
} from 'lucide-react';
import StrategyChart from '@/components/StrategyChart';

export default function CapstoneReport() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <header className="border-b border-slate-800 pb-8">
          <h1 className="text-4xl font-bold text-slate-50 tracking-tight">Volatility-Adjusted Trend Following</h1>
          <p className="text-slate-400 mt-2 text-lg">Algorithmic Trading Strategy Backtest & Performance Report</p>
        </header>

        {/* 1. Performance Ledger & Analysis (Top KPIs) */}
        <section>
          <h2 className="text-2xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
            <Activity className="w-6 h-6 text-blue-400" />
            Performance & Ledger Analysis
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <StatCard title="Sharpe Ratio" value="1.85" subtitle="Annualized" />
            <StatCard title="Expected Return" value="$142.50" subtitle="Per Trade" />
            <StatCard title="Avg. Trade Lifetime" value="4.2 Days" subtitle="Holding Period" />
            <StatCard title="Win Rate" value="62.4%" subtitle="Overall Success" />
          </div>

        {/* 🚀 这里就是放新代码的地方：可视化图表部分 */}
        <section>
          <h2 className="text-2xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
            <Activity className="w-6 h-6 text-blue-400" />
            Strategy Performance Visualization
          </h2>
          <StrategyChart />
        </section>

          {/* Trade Fates Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
              <span className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-500"/> Success (Take Profit)</span>
              <span className="text-xl font-bold text-slate-100">45%</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
              <span className="flex items-center gap-2"><Clock className="w-5 h-5 text-amber-500"/> Timeout (Time Exit)</span>
              <span className="text-xl font-bold text-slate-100">15%</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
              <span className="flex items-center gap-2"><XCircle className="w-5 h-5 text-rose-500"/> Stop-Loss Hit</span>
              <span className="text-xl font-bold text-slate-100">40%</span>
            </div>
          </div>
        </section>

        {/* 2. Strategy Logic: Entry & Exit */}
        <section className="grid md:grid-cols-2 gap-8">
          {/* Entry Logic */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Entry Orders & Market Phenomena
            </h3>
            <div className="space-y-4 text-sm text-slate-400">
              <p>
                <strong className="text-slate-200">Market Phenomena:</strong> This strategy aims to capture momentum anomalies in equity markets while avoiding "whipsaw" losses during periods of high market turbulence.
              </p>
              <p>
                <strong className="text-slate-200">How we enter:</strong> A long position is triggered when the 20-day Simple Moving Average (SMA) crosses above the 50-day SMA, <em>conditional</em> upon the 14-day Average True Range (ATR) being below its 30-day moving average.
              </p>
              <div className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-xs text-blue-300">
                // Entry Parameter Reasoning<br/>
                // SMA (20, 50): Standard momentum filter.<br/>
                // ATR Filter: Chosen because our research shows momentum strategies degrade significantly when market volatility spikes. The ATR condition filters out 'noisy' breakouts.
              </div>
            </div>
          </div>

          {/* Exit Logic */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-slate-100 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-rose-400" />
              Exit Orders & Trade Fates
            </h3>
            <div className="space-y-4 text-sm text-slate-400">
              <p>
                <strong className="text-slate-200">How we exit:</strong> Every trade has three mutually exclusive fates. Orders are placed simultaneously as an OCO (One-Cancels-the-Other) bracket.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong className="text-emerald-400">Success:</strong> Trailing stop of 2.5 ATR is hit in profit.</li>
                <li><strong className="text-rose-400">Stop-Loss:</strong> Hard stop at entry price minus 1.5 ATR.</li>
                <li><strong className="text-amber-400">Timeout:</strong> If neither threshold is hit after 10 trading days, the position is closed at market.</li>
              </ul>
              <div className="bg-slate-950 p-4 rounded border border-slate-800 font-mono text-xs text-blue-300">
                // Exit Parameter Reasoning<br/>
                // Timeout (10 Days): Capital efficiency. If a trend doesn't materialize within 2 weeks, the opportunity cost of tied-up capital outweighs the potential delayed alpha.
              </div>
            </div>
          </div>
        </section>

        {/* 3. Forward-Looking Analysis (The "Two Main Questions") */}
        <section className="bg-blue-950/20 border border-blue-900/50 rounded-xl p-8">
          <h2 className="text-2xl font-semibold text-blue-100 mb-6 flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-blue-400" />
            Forward-Looking Risk & Strategy Decay
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-slate-200 mb-2">1. Performance Monitoring</h4>
              <p className="text-sm text-slate-400">
                Going forward, we will monitor the <strong>Rolling 30-Day Sharpe Ratio</strong> against our backtest baseline (1.85). Performance is considered "in-line" as long as the rolling Sharpe remains within one standard deviation of the historical mean. We will also track the distribution of "Trade Fates"; a sudden spike in "Timeout" exits indicates the market regime has shifted to mean-reverting.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-2">2. Quantifying Strategy Death</h4>
              <p className="text-sm text-slate-400">
                The strategy will be officially paused or considered "dead" if one of two conditions is met:
                <br /><br />
                A) The current maximum drawdown exceeds <strong>1.5x the historical max drawdown</strong> (-12.4% * 1.5 = -18.6%). <br />
                B) We experience <strong>7 consecutive stop-loss triggers</strong>, indicating our volatility filter is no longer accurately predicting smooth momentum.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Mini Blotter / Ledger Preview */}
        <section>
          <h2 className="text-xl font-semibold text-slate-100 mb-4">Recent Trade Blotter</h2>
          <div className="overflow-x-auto rounded-lg border border-slate-800">
            <table className="w-full text-sm text-left text-slate-400">
              <thead className="text-xs text-slate-300 uppercase bg-slate-900 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Asset</th>
                  <th className="px-6 py-4">Action</th>
                  <th className="px-6 py-4">Entry Px</th>
                  <th className="px-6 py-4">Exit Px</th>
                  <th className="px-6 py-4">Fate</th>
                  <th className="px-6 py-4">PnL</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-slate-950 border-b border-slate-800">
                  <td className="px-6 py-4">2024-03-15</td>
                  <td className="px-6 py-4 font-mono">AAPL</td>
                  <td className="px-6 py-4 text-emerald-400">LONG</td>
                  <td className="px-6 py-4">$172.50</td>
                  <td className="px-6 py-4">$178.20</td>
                  <td className="px-6 py-4"><span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded text-xs">Success</span></td>
                  <td className="px-6 py-4 text-emerald-400">+$570.00</td>
                </tr>
                <tr className="bg-slate-950 border-b border-slate-800">
                  <td className="px-6 py-4">2024-03-12</td>
                  <td className="px-6 py-4 font-mono">TSLA</td>
                  <td className="px-6 py-4 text-emerald-400">LONG</td>
                  <td className="px-6 py-4">$165.20</td>
                  <td className="px-6 py-4">$161.00</td>
                  <td className="px-6 py-4"><span className="bg-rose-500/10 text-rose-400 px-2 py-1 rounded text-xs">Stop-Loss</span></td>
                  <td className="px-6 py-4 text-rose-400">-$420.00</td>
                </tr>
                <tr className="bg-slate-950">
                  <td className="px-6 py-4">2024-03-01</td>
                  <td className="px-6 py-4 font-mono">MSFT</td>
                  <td className="px-6 py-4 text-emerald-400">LONG</td>
                  <td className="px-6 py-4">$402.10</td>
                  <td className="px-6 py-4">$403.50</td>
                  <td className="px-6 py-4"><span className="bg-amber-500/10 text-amber-400 px-2 py-1 rounded text-xs">Timeout</span></td>
                  <td className="px-6 py-4 text-emerald-400">+$140.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </main>
  );
}

// 辅助组件：用于渲染顶部的数据卡片
function StatCard({ title, value, subtitle }: { title: string; value: string; subtitle: string }) {
  return (
    <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-sm flex flex-col justify-center">
      <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-slate-100 mt-1">{value}</p>
      <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
    </div>
  );
}