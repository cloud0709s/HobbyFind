'use client';

import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, XAxis, YAxis } from 'recharts';

import { CATEGORIES, type Hobby } from '@/features/hobby/constants/categories';

const BAR_COLOR: Record<(typeof CATEGORIES)[number]['slug'], string> = {
  sports: '#15803D',
  intelligence: '#2563EB',
  art: '#9333EA',
};

type BookmarkChartProps = {
  hobbies: Hobby[];
};

export function BookmarkChart({ hobbies }: BookmarkChartProps) {
  const total = hobbies.length;
  const rows = CATEGORIES.map((category) => {
    const count = hobbies.filter((hobby) => hobby.category === category.slug).length;
    const percent = total === 0 ? 0 : Math.round((count / total) * 100);

    return {
      slug: category.slug,
      name: category.name,
      count,
      label: `${count}개 · ${percent}%`,
      fill: BAR_COLOR[category.slug],
    };
  });
  const summary = rows.map((row) => `${row.name} ${row.label}`).join(', ');

  return (
    <div className="rounded-xl border border-line bg-surface p-6" role="img" aria-label={summary}>
      <p className="text-sm font-semibold text-ink">카테고리별 분포</p>
      <div className="mt-4 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 72, bottom: 0, left: 0 }}>
            <XAxis type="number" hide domain={[0, Math.max(total, 1)]} />
            <YAxis
              type="category"
              dataKey="name"
              width={56}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#222222', fontSize: 14 }}
            />
            <Bar dataKey="count" barSize={12} radius={8} isAnimationActive={false}>
              {rows.map((row) => (
                <Cell key={row.slug} fill={row.fill} />
              ))}
              <LabelList dataKey="label" position="right" fill="#222222" fontSize={14} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
