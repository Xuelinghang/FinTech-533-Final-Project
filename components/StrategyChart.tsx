"use client";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line 
} from 'recharts';

// 这里是模拟数据，后续你可以用 Python 导出的 JSON 替换
const data = [
  { date: '01-01', equity: 10000, drawdown: 0 },
  { date: '01-10', equity: 10200, drawdown: 0 },
  { date: '01-20', equity: 10100, drawdown: -100 },
  { date: '02-01', equity: 10500, drawdown: 0 },
  { date: '02-15', equity: 10800, drawdown: 0 },
  { date: '03-01', equity: 10400, drawdown: -400 },
  { date: '03-15', equity: 11200, drawdown: 0 },
];

export default function StrategyChart() {
  return (
    <div className="space-y-6 mb-8">
      {/* 净值曲线图 */}
      <div className="h-[350px] w-full bg-slate-900/40 p-4 rounded-xl border border-slate-800 shadow-inner">
        <h3 className="text-slate-300 text-sm font-medium mb-4 ml-2">Cumulative Equity (Backtest)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="date" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
              itemStyle={{ color: '#60a5fa' }}
            />
            <Area type="monotone" dataKey="equity" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorEquity)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* 回撤深度图 */}
      <div className="h-[150px] w-full bg-slate-900/40 p-4 rounded-xl border border-slate-800 shadow-inner">
        <h3 className="text-slate-300 text-sm font-medium mb-4 ml-2">Drawdown Analysis</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="date" hide />
            <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip />
            <Area type="monotone" dataKey="drawdown" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}