import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import {
  DatasetComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
} from 'echarts/components';
import { BarChart } from 'echarts/charts';
import { CanvasRenderer } from 'echarts/renderers';
import { ISource } from '@/interfaces/Dashboard/IDashboard';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { Box } from '@mui/material';

echarts.use([
  DatasetComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  BarChart,
  CanvasRenderer,
]);

export interface CustomBarChartResponsibleProps {
  source?: ISource[];
  maxWidth?: string;
  height?: string;
}

export const CustomBarChartResponsible: React.FC<CustomBarChartResponsibleProps> = ({
  source = [],
  height = '400px',
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const axisColor = theme.palette.graphs.font;
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.EChartsType | null>(null);

  const labels = source.map((item) => item.responsabli.keyUseName);

  useEffect(() => {
    if (!chartRef.current || source.length === 0) return;

    const chart = echarts.init(chartRef.current);
    chartInstance.current = chart;

    const data = source.map((item) => ({
      name: item.responsabli.keyUseName,
      value: [item.concluído, item.pendente],
    }));

    const option = {
      tooltip: {
        trigger: 'item',
        formatter: function (params: any) {
          const { name, seriesName, value, color } = params;
          return `
            <div style="font-family:'Inter', sans-serif; font-size:0.875rem; color:#333;">
              <div style="margin-bottom: 4px; font-weight: 600;">${name}</div>
              <div>
                <span style="display:inline-block;margin-right:4px;width:10px;height:10px;background-color:${color};border-radius:50%;"></span>
                ${seriesName}: ${value}
              </div>
            </div>
          `;
        },
      },
      legend: {
        data: [
          `${t('dashboard.cards.byOwner.caption.approved')}`,
          `${t('dashboard.cards.byOwner.caption.pending')}`,
        ],
        right: 0,
        icon: 'circle',
        textStyle: { color: axisColor },
      },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: data.map((d) => d.name),
        axisLabel: {
          interval: 0,
          rotate: 70,
          color: axisColor,
          formatter: (value: string) => (value.length > 11 ? value.slice(0, 11) + '...' : value),
        },
        axisTick: {
          alignWithLabel: true,
        },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: axisColor },
        splitLine: {
          show: true,
          lineStyle: { color: '#3d3d3d6e', type: 'dashed' },
        },
      },
      series: [
        {
          name: `${t('dashboard.cards.byOwner.caption.approved')}`,
          type: 'bar',
          data: data.map((d) => d.value[0]),
          itemStyle: { color: '#4CAF50' },
          barWidth: 30,
        },
        {
          name: `${t('dashboard.cards.byOwner.caption.pending')}`,
          type: 'bar',
          data: data.map((d) => d.value[1]),
          itemStyle: { color: '#ff8200' },
          barWidth: 30,
        },
      ],
    };

    chart.setOption(option);

    const resizeObserver = new ResizeObserver(() => {
      chart.resize();
    });

    resizeObserver.observe(chartRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.dispose();
    };
  }, [source, theme, t]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div
        style={{
          fontSize: '0.875rem',
          color: axisColor,
          marginLeft: '1rem',
          marginBottom: '-1.3rem',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {t('dashboard.cards.byBu.tooltip.quantity')}
      </div>

      <Box
        sx={{
          width: 'auto',
          overflowX: 'auto',
          paddingRight: 2,
          marginRight: '-1rem',
        }}
      >
        <div
          ref={chartRef}
          style={{
            width: `${Math.max(labels.length * 80, 600)}px`,
            height,
            minWidth: '100%',
          }}
        />
      </Box>
    </Box>
  );
};
