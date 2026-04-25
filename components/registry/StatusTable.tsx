'use client';

interface Transaction {
  id: string;
  customer: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Failed';
  date: string;
}

interface StatusTableProps {
  transactions: Transaction[];
}

export function StatusTable({ transactions }: StatusTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
      <div className="p-6">
        <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">Recent Transactions</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/5 text-xs font-semibold uppercase tracking-wider text-white/40">
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {transactions.map((tx) => (
              <tr key={tx.id} className="transition-colors hover:bg-white/5">
                <td className="px-6 py-4 text-sm font-medium text-white">{tx.customer}</td>
                <td className="px-6 py-4 text-sm text-white/70">{tx.amount}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    tx.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' :
                    tx.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' :
                    'bg-rose-500/10 text-rose-400'
                  }`}>
                    {tx.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-white/40">{tx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
