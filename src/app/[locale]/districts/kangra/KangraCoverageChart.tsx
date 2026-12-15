'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

type ChartInstance = { destroy: () => void };

type DoughnutChartConfig = {
  type: 'doughnut';
  data: {
    labels: string[];
    datasets: Array<{
      data: number[];
      backgroundColor: string[];
      borderColor: string;
      borderWidth: number;
    }>;
  };
  options: {
    responsive: boolean;
    maintainAspectRatio: boolean;
    cutout: string;
    plugins: {
      legend: {
        position: 'bottom';
        labels: {
          usePointStyle: boolean;
          boxWidth: number;
          padding: number;
          color: string;
        };
      };
    };
  };
};

type ChartConstructor = new (
  context: CanvasRenderingContext2D,
  config: DoughnutChartConfig
) => ChartInstance;

declare global {
  interface Window {
    Chart?: ChartConstructor;
  }
}

export function KangraCoverageChart({ locale }: { locale: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartInstance | null>(null);
  const hindi = locale === 'hi';

  const draw = () => {
    const canvas = canvasRef.current;
    const Chart = window.Chart;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || !Chart) return;

    chartRef.current?.destroy();
    chartRef.current = new Chart(context, {
      type: 'doughnut',
      data: {
        labels: hindi
          ? ['डिजिटाइज़ और जियोरेफरेंस', 'डिजिटाइज़, जियोरेफरेंस नहीं', 'डिजिटाइज़ नहीं']
          : ['Digitised and georeferenced', 'Digitised, not georeferenced', 'Not digitised'],
        datasets: [{
          data: [3476, 295, 137],
          backgroundColor: ['#168653', '#d49a43', '#9aa8b8'],
          borderColor: '#ffffff',
          borderWidth: 3,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { usePointStyle: true, boxWidth: 8, padding: 18, color: '#34465b' },
          },
        },
      },
    });
  };

  useEffect(() => {
    draw();
    return () => chartRef.current?.destroy();
  }, [locale]);

  return (
    <>
      <Script
        src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"
        strategy="afterInteractive"
        onLoad={draw}
      />
      <div className="relative h-64 w-full">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={hindi ? 'डिजिटलीकरण चार्ट: 3,908 में से 3,771 राजस्व गाँव डिजिटाइज़ हैं और 137 डिजिटाइज़ नहीं हैं। साथ के आँकड़ों में 3,476 जियोरेफरेंस और 295 डिजिटाइज़ लेकिन जियोरेफरेंस नहीं किए गए गाँव शामिल हैं।' : 'Digitisation chart: 3,771 of 3,908 revenue villages are digitised and 137 are not. The accompanying figures show 3,476 georeferenced villages and 295 digitised but not georeferenced villages.'}
        />
        <div className="pointer-events-none absolute inset-x-0 top-[34%] text-center">
          <strong className="block text-3xl font-bold text-[#123b2a]">96.49%</strong>
          <span className="text-xs font-medium text-slate-600">{hindi ? 'गाँव डिजिटाइज़' : 'villages digitised'}</span>
        </div>
      </div>
      <p className="mt-2 text-center text-sm font-medium text-slate-700">
        {hindi ? '3,908 राजस्व गाँवों में से 3,476 जियोरेफरेंस हैं, 295 डिजिटाइज़ लेकिन जियोरेफरेंस नहीं हैं और 137 डिजिटाइज़ नहीं हैं।' : 'Of 3,908 revenue villages, 3,476 are georeferenced, 295 are digitised but not georeferenced, and 137 are not digitised.'}
      </p>
    </>
  );
}
