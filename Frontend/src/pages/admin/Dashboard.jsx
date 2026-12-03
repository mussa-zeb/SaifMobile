import { useEffect, useState } from 'react'
import { Smartphone, SprayCan, Headphones, TrendingUp, TrendingDown, ShoppingCart, Package } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { api } from '../../api'
import { CURRENCY } from '../../config'

function StatCard({ title, value, sub, Icon, accent = 'text-text-primary', iconBg = 'bg-black/5', iconColor = 'text-text-secondary' }) {
  return (
    <div className="card p-3 sm:p-5 flex flex-col gap-2">
      <span className={`grid h-8 w-8 sm:h-12 sm:w-12 place-items-center rounded-md shrink-0 ${iconBg} ${iconColor}`}><Icon className="h-4 w-4 sm:h-6 sm:w-6" /></span>
      <div>
        <p className="stat-title text-[10px] sm:text-sm text-text-secondary font-medium">{title}</p>
        <p className={`stat-value text-md sm:text-2xl font-extrabold mt-1 ${accent}`}>{value}</p>
        {sub && <p className="mt-0.5 text-[10px] text-text-muted">{sub}</p>}
      </div>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    return (
      <div className="rounded-xl border border-border bg-surface p-3 shadow-xl">
        <p className="text-sm font-bold text-text-primary mb-1">{label}</p>
        <p className={`text-sm font-extrabold ${value >= 0 ? 'text-success' : 'text-danger'}`}>{value >= 0 ? '+' : '-'}{CURRENCY} {Math.abs(value).toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [range, setRange] = useState('1w') 

  useEffect(() => {
    let alive = true
    api.getDashboard({ range })
      .then((d) => { if (alive) { setData(d); setError('') } })
      .catch((e) => { if (alive) setError(`Failed to load dashboard data:\n\n${e.message}`) })
    return () => { alive = false }
  }, [range])

  if (error) return <div className="admin-main-pad"><p role="alert" className="text-danger font-semibold bg-danger/10 p-4 rounded-xl whitespace-pre-wrap">{error}</p></div>
  if (!data) return <div className="admin-main-pad" aria-busy="true"><div className="grid gap-3 grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}</div><div className="skeleton mt-6 h-72 rounded-2xl" /></div>

  const trendData = data.trend || []
  const isProfit = data.rangeStats.profit >= 0

  return (
    <div className="w-full overflow-hidden admin-main-pad">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="page-title text-xl sm:text-2xl">Dashboard</h1>
          <p className="page-subtitle text-xs sm:text-sm">Overview of your store's performance</p>
        </div>
        <div className="flex rounded-xl border border-border bg-surface-hover p-1 w-full sm:w-auto">
          {['1w', '1m', '90d', '1y'].map((t) => (
            <button key={t} type="button" aria-pressed={range === t} onClick={() => setRange(t)} className={`flex-1 sm:flex-none rounded-lg px-2 sm:px-4 py-1.5 text-xs sm:text-sm font-bold transition-all ${range === t ? 'bg-brand text-white shadow-md' : 'text-text-secondary hover:text-text-primary hover:bg-white'}`}>
              {t === '1w' ? '7D' : t === '1m' ? '30D' : t === '90d' ? '90D' : '1Y'}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-3">
        <StatCard title="Available Mobiles" value={data.available.mobile} sub="current stock" Icon={Smartphone} iconColor="text-brand" iconBg="bg-brand/10" />
        <StatCard title="Available Perfumes" value={data.available.perfume} sub="current stock" Icon={SprayCan} iconColor="text-gold" iconBg="bg-gold/10" />
        <StatCard title="Available Accessories" value={data.available.headphone} sub="current stock" Icon={Headphones} iconColor="text-text-primary" iconBg="bg-sand" />
        <StatCard title="Sales Revenue" value={`${CURRENCY} ${Number(data.rangeStats.salesTotal).toLocaleString()}`} sub={`${data.rangeStats.salesCount} items sold`} Icon={ShoppingCart} iconColor="text-success" iconBg="bg-success/10" />
        <StatCard title="Restocks" value={`${CURRENCY} ${Number(data.rangeStats.buysTotal).toLocaleString()}`} sub="added cost" Icon={Package} iconColor="text-text-secondary" iconBg="bg-black/5" />
        <StatCard title="Profit / Loss" value={`${CURRENCY} ${Number(data.rangeStats.profit).toLocaleString()}`} sub="selected period" Icon={isProfit ? TrendingUp : TrendingDown} accent={isProfit ? 'text-success' : 'text-danger'} iconBg={isProfit ? 'bg-success/10' : 'bg-danger/10'} iconColor={isProfit ? 'text-success' : 'text-danger'} />
      </div>

      <div className="mt-6 sm:mt-8 card p-4 sm:p-6 w-full overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-6">
          <div><h2 className="text-base sm:text-lg font-bold text-text-primary">Profit Growth</h2><p className="text-xs sm:text-sm text-text-secondary mt-0.5">Daily profit</p></div>
          <p className={`text-sm sm:text-xl font-black ${isProfit ? 'text-success' : 'text-danger'}`}>{isProfit ? '+' : ''}{CURRENCY} {Number(data.rangeStats.profit).toLocaleString()}</p>
        </div>

        <div className="h-[250px] sm:h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c94a06" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#c94a06" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e6dfd2" vertical={false} />
              <XAxis dataKey="label" stroke="#9ca3af" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} minTickGap={20} />
              <YAxis stroke="#9ca3af" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(value) => value >= 1000 ? `${value / 1000}k` : value} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#d1d5db', strokeWidth: 1, strokeDasharray: '3 3' }} />
              <Area type="monotone" dataKey="profit" stroke="#c94a06" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" activeDot={{ r: 6, fill: '#c94a06', stroke: '#ffffff', strokeWidth: 2 }} dot={{ r: 3, fill: '#ffffff', stroke: '#c94a06', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}