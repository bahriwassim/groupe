'use client';

import { Pie, PieChart, ResponsiveContainer, Legend, Cell, Tooltip } from 'recharts';
import { orders, products, productCategories } from '@/lib/data';
import type { ProductCategory } from '@/lib/types';
import { ChartContainer, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';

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

const chartConfig = data.reduce((acc, { name }, index) => {
    acc[name as keyof typeof acc] = {
      label: name,
      color: `hsl(var(--chart-${index + 1}))`,
    };
    return acc;
}, {} as ChartConfig)

export default function ProductPopularityChart() {
  return (
    <ChartContainer config={chartConfig} className="w-full h-[350px]">
      <PieChart>
        <Tooltip 
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent />}
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          strokeWidth={2}
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={`var(--color-${entry.name})`} />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}
