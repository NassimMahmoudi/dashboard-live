export interface SalesData {
  name: string;
  value: number;
}

export interface Metric {
  label: string;
  value: string | number;
  trend: number; // percentage
  status: 'up' | 'down';
}

export interface Transaction {
  id: string;
  customer: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Failed';
  date: string;
}

export const getSalesData = async (): Promise<SalesData[]> => {
  return [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 2000 },
    { name: 'Apr', value: 2780 },
    { name: 'May', value: 1890 },
    { name: 'Jun', value: 2390 },
    { name: 'Jul', value: 3490 },
  ];
};

export const getMetrics = async (): Promise<Metric[]> => {
  return [
    { label: 'Total Revenue', value: '$128,430', trend: 12.5, status: 'up' },
    { label: 'Active Users', value: '14,230', trend: -2.4, status: 'down' },
    { label: 'Sales Growth', value: '+18%', trend: 5.2, status: 'up' },
  ];
};

export const getTransactions = async (): Promise<Transaction[]> => {
  return [
    { id: '1', customer: 'Alex Rivera', amount: '$450.00', status: 'Completed', date: '2026-04-20' },
    { id: '2', customer: 'Jordan Smith', amount: '$1,200.00', status: 'Pending', date: '2026-04-21' },
    { id: '3', customer: 'Casey Chen', amount: '$89.00', status: 'Completed', date: '2026-04-22' },
    { id: '4', customer: 'Sam Taylor', amount: '$210.00', status: 'Failed', date: '2026-04-23' },
    { id: '5', customer: 'Morgan Lee', amount: '$540.00', status: 'Completed', date: '2026-04-24' },
  ];
};
