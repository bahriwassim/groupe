'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { orders } from '@/lib/data';
import { subDays, format } from 'date-fns';
import { ChartTooltipContent } from '@/components/ui/chart';

const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), i)).reverse();

const data = last7Days.map(day => ({
  name: format(day, 'EEE'),
  total: orders.filter(order => new Date(order.orderDate).toDateString() === day.toDateString()).length,
}));

export default function DailyOrdersChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
          allowDecimals={false}
        />
        <Tooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent />} 
        />
        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
