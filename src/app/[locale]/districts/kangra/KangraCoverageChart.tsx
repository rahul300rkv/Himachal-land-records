'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

declare global { interface Window { Chart?: any } }

export function KangraCoverageChart({ locale }: { locale: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);
  const hindi = locale === 'hi';
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas || !window.Chart) return;
    chartRef.current?.destroy();
    chartRef.current = new window.Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: { labels: hindi ? ['डिजिटाइज़', 'डिजिटाइज़ नहीं'] : ['Digitised', 'Not digitised'], datasets: [{ data: [3771, 137], backgroundColor: ['#168653', '#d7dee8'], borderColor: '#ffffff', borderWidth: 3 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '72%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, padding: 18, color: '#34465b' } } } }
    });
  };
  useEffect(() => () => chartRef.current?.destroy(), []);
  return <><Script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js" strategy="afterInteractive" onLoad={draw} /><div className="relative h-64 w-full"><canvas ref={canvasRef} role="img" aria-label={hindi ? '3,908 में से 3,771 राजस्व गाँव डिजिटाइज़ हैं' : '3,771 of 3,908 revenue villages are digitised'} /><div className="pointer-events-none absolute inset-x-0 top-[34%] text-center"><strong className="block text-3xl font-bold text-[#123b2a]">96.49%</strong><span className="text-xs font-medium text-slate-600">{hindi ? 'गाँव डिजिटाइज़' : 'villages digitised'}</span></div></div></>;
}
