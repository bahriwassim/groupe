'use client';

import { Pie, PieChart, ResponsiveContainer, Legend, Cell, Tooltip } from 'recharts';
import { orders, products, productCategories } from '@/lib/data';
import type { ProductCategory } from '@/lib/types';
import { ChartTooltipContent, ChartLegendContent } from '@/components/ui/chart';

const categoryCounts = productCategories.reduce((acc, category) => {
  acc[category] = 0;
  return acc;
}, {} as Record<ProductCategory, number>);

orders.forEach(order => {
  order.items.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (product) {
      categoryCounts[product.category] += item.quantity;
    }
  });
});

const data = Object.entries(categoryCounts)
  .map(([name, value]) => ({ name, value }))
  .filter(d => d.value > 0);

const COLORS = [
    'hsl(var(--chart-1))', 
    'hsl(var(--chart-2))', 
    'hsl(var(--chart-3))', 
    'hsl(var(--chart-4))', 
    'hsl(var(--chart-5))'
];

export default function ProductPopularityChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <PieChart>
        <Tooltip 
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent />}
        />
        <Legend content={<ChartLegendContent />} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          strokeWidth={2}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
