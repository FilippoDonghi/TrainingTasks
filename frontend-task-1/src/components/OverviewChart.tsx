import { useState } from 'react'
import { Bar, BarChart, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { BarShapeProps } from 'recharts'
import { AppSelect } from './AppSelect'
import { ChartCard } from './ChartCard'
import { periods, week } from '../data/overview'

export function OverviewChart() {
  const [period, setPeriod] = useState(periods[0].value)
  const scale = periods.find(({ value }) => value === period)?.scale ?? 1
  const data = week.map(({ day, visits, height }) => ({
    day, visits: Math.round(visits * scale), height: height * scale,
  }))

  return (
    <ChartCard title="User Overview" subtitle="+25% compared to last 30 days"
      actions={<AppSelect label="User Overview period" options={periods} value={period} width="130px" onChange={setPeriod} />}>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <XAxis dataKey="day" height={30} tickSize={0} tickMargin={8} tickLine={false} axisLine={false}
            tick={{ fontSize: 12, style: { lineHeight: '15px' }, fill: 'var(--chakra-colors-app-muted)' }} />
          <YAxis hide domain={[0, 130]} />
          <Tooltip cursor={false} formatter={(_, name, item) => [item.payload.visits, name]} />
          <Bar dataKey="height" name="New clients" barSize={18} isAnimationActive={false}
            shape={({ x, y, width, height, payload }: BarShapeProps) => (
              <Rectangle x={x} y={y} width={width} height={height} radius={[6, 6, 0, 0]}
                fill={payload.day === 'Wed' ? 'var(--chakra-colors-chart-purple)' : 'var(--chakra-colors-chart-muted)'} />
            )} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}
