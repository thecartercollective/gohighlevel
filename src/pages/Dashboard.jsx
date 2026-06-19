import { DollarSign, TrendingUp, Home, Percent, BarChart3 } from 'lucide-react';
import { useData } from '../context/useData';
import KPICard from '../components/KPICard';
import { formatCurrency, formatDate, formatPercent } from '../utils/format';
import { STAGE_LABELS } from '../data/sampleData';

export default function Dashboard() {
  const { contacts, closedDeals, campaigns } = useData();

  const now = new Date('2026-06-19T00:00:00');
  const ytdDeals = closedDeals.filter((d) => new Date(d.close_date + 'T00:00:00').getFullYear() === now.getFullYear());
  const ytdGci = ytdDeals.reduce((sum, d) => sum + d.gci, 0);

  const pipelineValue = contacts
    .filter((c) => ['buyer', 'seller'].includes(c.segment) && c.deal_value)
    .reduce((sum, c) => sum + c.deal_value, 0);

  const closingsThisMonth = closedDeals.filter((d) => {
    const dt = new Date(d.close_date + 'T00:00:00');
    return dt.getFullYear() === now.getFullYear() && dt.getMonth() === now.getMonth();
  });

  const totalLeads = contacts.filter((c) => ['buyer', 'seller'].includes(c.segment)).length;
  const conversionRate = totalLeads > 0 ? (closedDeals.length / (totalLeads + closedDeals.length)) * 100 : 0;

  const avgDealSize = closedDeals.length > 0
    ? closedDeals.reduce((sum, d) => sum + d.sale_price, 0) / closedDeals.length
    : 0;

  const referralLeaderboard = Object.entries(
    closedDeals.reduce((acc, d) => {
      acc[d.referral_source] = (acc[d.referral_source] || 0) + d.gci;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const pipelines = ['buyer', 'seller', 'event'];
  const pipelineHealth = pipelines.map((p) => {
    const inPipeline = contacts.filter((c) => c.pipeline_name === p);
    return {
      name: p,
      count: inPipeline.length,
      value: inPipeline.reduce((sum, c) => sum + (c.deal_value || 0), 0),
    };
  });

  const recentActivity = [...contacts]
    .sort((a, b) => new Date(b.last_interaction) - new Date(a.last_interaction))
    .slice(0, 6);

  const upcomingClosings = contacts
    .filter((c) => c.pipeline_stage === 'under-contract')
    .sort((a, b) => new Date(a.last_interaction) - new Date(b.last_interaction));

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-6">
      <h2 className="font-display text-2xl sm:text-3xl font-bold">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard label="YTD GCI" value={formatCurrency(ytdGci)} subtext={`${ytdDeals.length} deals closed`} icon={DollarSign} />
        <KPICard label="Pipeline Value" value={formatCurrency(pipelineValue)} subtext="Active buyers + sellers" icon={TrendingUp} />
        <KPICard label="Closings This Month" value={closingsThisMonth.length} subtext={formatCurrency(closingsThisMonth.reduce((s, d) => s + d.gci, 0)) + ' GCI'} icon={Home} />
        <KPICard label="Conversion Rate" value={formatPercent(conversionRate)} subtext="Leads to closed deals" icon={Percent} />
        <KPICard label="Avg Deal Size" value={formatCurrency(avgDealSize)} subtext="Across all closed deals" icon={BarChart3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-black/10 rounded-lg p-4 sm:p-5">
          <h3 className="font-display text-lg font-bold mb-3">Pipeline Health</h3>
          <ul className="flex flex-col gap-2">
            {pipelineHealth.map((p) => (
              <li key={p.name} className="flex items-center justify-between border-b border-black/5 pb-2 last:border-0 last:pb-0">
                <span className="font-semibold capitalize">{p.name} Pipeline</span>
                <span className="text-sm text-gray-600">
                  {p.count} contacts &middot; <span className="text-brand-green font-semibold">{formatCurrency(p.value)}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white border border-black/10 rounded-lg p-4 sm:p-5">
          <h3 className="font-display text-lg font-bold mb-3">Top Referral Sources</h3>
          {referralLeaderboard.length === 0 ? (
            <p className="text-sm text-gray-500">No referral data yet.</p>
          ) : (
            <ol className="flex flex-col gap-2">
              {referralLeaderboard.map(([source, gci], i) => (
                <li key={source} className="flex items-center justify-between border-b border-black/5 pb-2 last:border-0 last:pb-0">
                  <span className="font-semibold">
                    <span className="text-brand-pink mr-2">#{i + 1}</span>
                    {source}
                  </span>
                  <span className="text-sm text-brand-green font-semibold">{formatCurrency(gci)}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="bg-white border border-black/10 rounded-lg p-4 sm:p-5">
          <h3 className="font-display text-lg font-bold mb-3">Recent Activity</h3>
          <ul className="flex flex-col gap-2">
            {recentActivity.map((c) => (
              <li key={c.id} className="flex items-center justify-between border-b border-black/5 pb-2 last:border-0 last:pb-0 text-sm">
                <span>
                  <span className="font-semibold">{c.name}</span>{' '}
                  <span className="text-gray-500">
                    ({c.segment}{c.pipeline_stage ? ` · ${STAGE_LABELS[c.pipeline_stage] || c.pipeline_stage}` : ''})
                  </span>
                </span>
                <span className="text-gray-500">{formatDate(c.last_interaction)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white border border-black/10 rounded-lg p-4 sm:p-5">
          <h3 className="font-display text-lg font-bold mb-3">Upcoming Closings</h3>
          {upcomingClosings.length === 0 ? (
            <p className="text-sm text-gray-500">No contracts currently pending.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {upcomingClosings.map((c) => (
                <li key={c.id} className="flex items-center justify-between border-b border-black/5 pb-2 last:border-0 last:pb-0 text-sm">
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-brand-green font-semibold">{formatCurrency(c.deal_value)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="bg-white border border-black/10 rounded-lg p-4 sm:p-5">
        <h3 className="font-display text-lg font-bold mb-3">Active Campaigns</h3>
        <ul className="flex flex-col sm:flex-row gap-3">
          {campaigns.filter((c) => c.status === 'active').map((c) => (
            <li key={c.id} className="flex-1 border border-black/10 rounded-md p-3 bg-brand-aqua/10">
              <p className="font-semibold">{c.name}</p>
              <p className="text-sm text-gray-600">{c.registrations} registered · ROI {formatPercent(c.roi)}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
