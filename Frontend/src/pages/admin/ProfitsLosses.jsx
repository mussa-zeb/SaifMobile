import { useEffect, useState } from 'react'
import { Download, DollarSign, Wallet, TrendingUp, TrendingDown, X } from 'lucide-react'
import { api } from '../../api'
import { CURRENCY } from '../../config'
import Pagination from '../../components/Pagination'
import { useToast } from '../../components/ui/Feedback'

const fmtDate = (d) =>
  new Date(d).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export default function ProfitsLosses() {
  const toast = useToast()
  const [sales, setSales] = useState([])
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)

  const [modal, setModal] = useState(false)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
    api
      .getSales()
      .then((data) => {
        const normalized = data.map((sale) => {
          if (!sale.items || sale.items.length === 0) {
            return {
              ...sale,
              items: [
                {
                  productName: sale.productName || 'Unknown',
                  costPrice: sale.costPrice || 0,
                  sellPrice: sale.sellPrice || 0,
                  quantity: 1,
                },
              ],
            }
          }
          return sale
        })
        setSales(normalized)
      })
      .catch((err) => {
        toast.error(`Failed to load profit data: ${err.message}`)
      })
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleDownload() {
    setDownloading(true)
    try {
      await api.downloadSalesPdf(startDate, endDate)
      setModal(false)
      toast.success('PDF downloaded.')
    } catch (err) {
      toast.error(`PDF download error: ${err.message}`)
    } finally {
      setDownloading(false)
    }
  }

  const completedSales = sales.filter((s) => s.status !== 'returned')
  const totals = completedSales.reduce(
    (acc, s) => {
      const saleCost = s.items.reduce((sum, item) => sum + item.costPrice * item.quantity, 0)
      const saleRevenue = s.items.reduce((sum, item) => sum + item.sellPrice * item.quantity, 0)
      acc.revenue += saleRevenue
      acc.cost += saleCost
      acc.profit += saleRevenue - saleCost
      return acc
    },
    { revenue: 0, cost: 0, profit: 0 }
  )

  const isProfit = totals.profit >= 0

  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentSales = sales.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(sales.length / itemsPerPage)

  const getStatusBadgeClass = (status) =>
    status === 'returned'
      ? 'inline-flex items-center rounded-full bg-amber-100 text-amber-800 px-2.5 py-0.5 text-xs font-semibold capitalize whitespace-nowrap'
      : 'inline-flex items-center rounded-full bg-emerald-100 text-emerald-700 px-2.5 py-0.5 text-xs font-semibold capitalize whitespace-nowrap'

  return (
    <div className="page-container w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="page-title">Profits &amp; Losses</h1>
          <p className="page-subtitle">Revenue from completed sales only</p>
        </div>
        <button
          type="button"
          onClick={() => setModal(true)}
          disabled={completedSales.length === 0}
          className="btn-primary inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 w-full sm:w-auto"
        >
          <Download className="h-4 w-4 shrink-0" /> Export PDF
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="mt-6 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-3">
        <div className="card p-3.5 lg:p-5 flex items-center gap-3 min-w-0">
          <span className="grid h-10 w-10 lg:h-12 lg:w-12 place-items-center rounded-xl bg-amber-500/10 text-amber-600 shrink-0">
            <DollarSign className="h-5 w-5 lg:h-6 lg:w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-text-secondary font-semibold uppercase tracking-wide whitespace-nowrap">
              Total Revenue
            </p>
            <p className="text-base lg:text-xl xl:text-2xl font-extrabold text-text-primary mt-0.5 whitespace-nowrap">
              {CURRENCY} {totals.revenue.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="card p-3.5 lg:p-5 flex items-center gap-3 min-w-0">
          <span className="grid h-10 w-10 lg:h-12 lg:w-12 place-items-center rounded-xl bg-slate-100 text-slate-600 shrink-0">
            <Wallet className="h-5 w-5 lg:h-6 lg:w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-text-secondary font-semibold uppercase tracking-wide whitespace-nowrap">
              Total Cost
            </p>
            <p className="text-base lg:text-xl xl:text-2xl font-extrabold text-text-primary mt-0.5 whitespace-nowrap">
              {CURRENCY} {totals.cost.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="card p-3.5 lg:p-5 flex items-center gap-3 min-w-0">
          <span
            className={`grid h-10 w-10 lg:h-12 lg:w-12 place-items-center rounded-xl shrink-0 ${
              isProfit ? 'bg-emerald-500/10 text-emerald-600' : 'bg-danger/100/10 text-danger'
            }`}
          >
            {isProfit ? (
              <TrendingUp className="h-5 w-5 lg:h-6 lg:w-6" />
            ) : (
              <TrendingDown className="h-5 w-5 lg:h-6 lg:w-6" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-text-secondary font-semibold uppercase tracking-wide whitespace-nowrap">
              Net Profit
            </p>
            <p
              className={`text-base lg:text-xl xl:text-2xl font-extrabold mt-0.5 whitespace-nowrap ${
                isProfit ? 'text-emerald-600' : 'text-danger'
              }`}
            >
              {CURRENCY} {totals.profit.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block mt-6 card overflow-x-auto">
        <table className="data-table w-full border-collapse text-xs lg:text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-hover/80 text-[11px] uppercase tracking-wider text-text-secondary">
              <th className="px-3 lg:px-4 py-3 text-left font-semibold whitespace-nowrap">Date</th>
              <th className="px-3 lg:px-4 py-3 text-left font-semibold whitespace-nowrap">Customer</th>
              <th className="px-3 lg:px-4 py-3 text-left font-semibold whitespace-nowrap">Items</th>
              <th className="px-3 lg:px-4 py-3 text-left font-semibold whitespace-nowrap">Total Cost</th>
              <th className="px-3 lg:px-4 py-3 text-left font-semibold whitespace-nowrap">Total Revenue</th>
              <th className="px-3 lg:px-4 py-3 text-left font-semibold whitespace-nowrap">Status</th>
              <th className="px-3 lg:px-4 py-3 text-left font-semibold whitespace-nowrap">Profit / Loss</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading && (
              <tr>
                <td colSpan={7} className="text-center py-10 text-text-secondary">
                  Loading...
                </td>
              </tr>
            )}
            {!loading && sales.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-10 text-text-muted">
                  No sales recorded yet.
                </td>
              </tr>
            )}
            {!loading &&
              currentSales.map((s) => {
                const isReturned = s.status === 'returned'
                const saleCost = s.items.reduce((sum, item) => sum + item.costPrice * item.quantity, 0)
                const saleRevenue = s.items.reduce(
                  (sum, item) => sum + item.sellPrice * item.quantity,
                  0
                )
                const profit = saleRevenue - saleCost
                const isRowProfit = profit >= 0

                return (
                  <tr
                    key={s._id}
                    className={`hover:bg-surface-hover transition-colors ${isReturned ? 'opacity-65 bg-amber-50/20' : ''}`}
                  >
                    <td className="px-3 lg:px-4 py-3 whitespace-nowrap align-middle text-text-secondary">
                      {fmtDate(s.date)}
                    </td>
                    <td className="px-3 lg:px-4 py-3 whitespace-nowrap align-middle font-semibold text-text-primary">
                      {s.customer?.name}
                    </td>
                    <td className="px-3 lg:px-4 py-3 whitespace-nowrap align-middle text-text-secondary">
                      {s.items.length} {s.items.length === 1 ? 'item' : 'items'}
                    </td>
                    <td className="px-3 lg:px-4 py-3 whitespace-nowrap align-middle text-text-secondary">
                      {CURRENCY} {saleCost.toLocaleString()}
                    </td>
                    <td
                      className={`px-3 lg:px-4 py-3 whitespace-nowrap align-middle font-semibold ${
                        isReturned
                          ? 'line-through text-text-muted'
                          : 'text-emerald-700'
                      }`}
                    >
                      {CURRENCY} {saleRevenue.toLocaleString()}
                    </td>
                    <td className="px-3 lg:px-4 py-3 whitespace-nowrap align-middle">
                      <span className={getStatusBadgeClass(s.status)}>{s.status}</span>
                    </td>
                    <td className="px-3 lg:px-4 py-3 whitespace-nowrap align-middle">
                      {isReturned ? (
                        <span className="inline-flex items-center rounded-full bg-danger/15 text-danger px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap">
                          Returned
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ${
                            isRowProfit
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-danger/15 text-danger'
                          }`}
                        >
                          {isRowProfit ? '+' : '-'}
                          {CURRENCY} {Math.abs(profit).toLocaleString()}
                        </span>
                      )}
                    </td>
                  </tr>
                )
              })}
          </tbody>
        </table>
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden mt-4 space-y-3">
        {loading && <p className="text-center py-6 text-text-muted">Loading...</p>}
        {!loading && sales.length === 0 && <p className="text-center py-6 text-text-muted">No sales yet.</p>}
        {currentSales.map((s) => {
          const isReturned = s.status === 'returned'
          const saleCost = s.items.reduce((sum, item) => sum + item.costPrice * item.quantity, 0)
          const saleRevenue = s.items.reduce((sum, item) => sum + item.sellPrice * item.quantity, 0)
          const profit = saleRevenue - saleCost
          const isRowProfit = profit >= 0

          return (
            <div
              key={s._id}
              className={`card p-3 flex flex-col gap-2 ${isReturned ? 'opacity-65' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-text-primary text-sm">{s.customer?.name}</h3>
                  <p className="text-[10px] text-text-muted">{fmtDate(s.date)}</p>
                </div>
                <span className={getStatusBadgeClass(s.status)}>{s.status}</span>
              </div>
              <div className="grid grid-cols-3 gap-1 text-xs border-t border-border pt-2">
                <div>
                  <span className="text-text-muted text-[10px] block">Cost</span>
                  <span className="text-text-primary font-medium">
                    {CURRENCY} {saleCost.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-text-muted text-[10px] block">Revenue</span>
                  <span
                    className={`font-semibold ${
                      isReturned ? 'line-through text-text-muted' : 'text-emerald-700'
                    }`}
                  >
                    {CURRENCY} {saleRevenue.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-text-muted text-[10px] block">Profit</span>
                  {isReturned ? (
                    <span className="font-bold text-danger">Returned</span>
                  ) : (
                    <span
                      className={`font-bold ${isRowProfit ? 'text-emerald-600' : 'text-danger'}`}
                    >
                      {isRowProfit ? '+' : '-'}
                      {CURRENCY} {Math.abs(profit).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </div>

      {/* DOWNLOAD MODAL */}
      {modal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-container max-w-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-text-primary">Export PDF</h3>
                <p className="text-xs text-text-secondary">
                  Select a date range. Leave blank for all time.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModal(false)}
                className="p-1.5 hover:bg-sand rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-border px-3 py-2 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase mb-1">To Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-border px-3 py-2 text-sm outline-none focus:border-brand"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 mt-2 border-t border-border">
              <button
                type="button"
                onClick={() => setModal(false)}
                className="rounded-xl border border-border px-4 py-2 text-sm font-bold text-text-primary hover:bg-surface-hover"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="rounded-xl bg-brand px-6 py-2 text-sm font-bold text-white hover:bg-brand-hover"
              >
                {downloading ? 'Generating...' : 'Download PDF'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}