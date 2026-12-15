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

export function MandiCoverageChart({ locale }: { locale: string }) {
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
          data: [2569, 785, 13],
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
          aria-label={hindi
            ? 'डिजिटलीकरण चार्ट: 3,367 डैशबोर्ड गाँवों में से 2,569 जियोरेफरेंस हैं, 785 डिजिटाइज़ लेकिन जियोरेफरेंस नहीं हैं और 13 डिजिटाइज़ नहीं हैं। कुल 3,354 गाँव डिजिटाइज़ हैं (99.61%)।'
            : 'Digitisation chart: of 3,367 dashboard villages, 2,569 are digitised and georeferenced, 785 are digitised but not georeferenced, and 13 are not digitised. In total, 3,354 villages are digitised (99.61%).'}
        />
        <div className="pointer-events-none absolute inset-x-0 top-[34%] text-center">
          <strong className="block text-3xl font-bold text-[#123b2a]">99.61%</strong>
          <span className="text-xs font-medium text-slate-600">
            {hindi ? 'गाँव डिजिटाइज़' : 'villages digitised'}
          </span>
        </div>
      </div>
      <p className="mt-2 text-center text-sm font-medium text-slate-700">
        {hindi
          ? '3,367 डैशबोर्ड गाँवों में से 2,569 जियोरेफरेंस हैं, 785 डिजिटाइज़ लेकिन जियोरेफरेंस नहीं हैं और 13 डिजिटाइज़ नहीं हैं।'
          : 'Of 3,367 dashboard villages, 2,569 are georeferenced, 785 are digitised but not georeferenced, and 13 are not digitised.'}
      </p>
    </>
  );
}
