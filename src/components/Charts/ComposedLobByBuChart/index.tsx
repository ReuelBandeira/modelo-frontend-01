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
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

echarts.use([
  DatasetComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  BarChart,
  CanvasRenderer,
]);

export interface CustomBarChartLobByBuProps {
  labels?: string[];
  values?: number[];
  width?: string;
  height?: string;
}

export const CustomBarChartLobByBu: React.FC<CustomBarChartLobByBuProps> = ({
  labels = [],
  values = [],
  height = '400px',
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const axisColor = theme.palette.graphs.font;
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.EChartsType | null>(null);

  useEffect(() => {
    if (chartRef.current && labels.length > 0 && values.length > 0) {
      const chart = echarts.init(chartRef.current);
      chartInstance.current = chart;

      const option = {
        title: {
          text: 'Análise por BU',
          left: 'center',
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
          formatter: function (params: any) {
            const data = params[0];
            const value = (data.value * 100).toFixed(0) + '%';
            return `
            <div style="font-size: 13px;">
              <strong>${data.name}</strong><br/>
              LOB: ${value}
            </div>
            `;
          },
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: labels,
          axisLabel: {
            interval: 0,
            color: axisColor,
            formatter: function (value: string) {
              return value.length > 11 ? value.slice(0, 11) + '...' : value;
            },
          },
          axisTick: {
            alignWithLabel: true,
          },
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            formatter: (value: number) => `${(value * 100).toFixed(0)}`,
            color: axisColor,
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#3d3d3d6e',
              type: 'dashed',
            },
          },
        },
        series: [
          {
            name: '',
            type: 'bar',
            data: values,
            itemStyle: {
              color: '#0050dc',
            },
            barWidth: '30',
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
    }
  }, [labels, values, theme]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div
        style={{
          fontSize: '0.875rem',
          color: axisColor,
          marginLeft: '1rem',
          marginBottom: '-1.5rem',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {t('dashboard.cards.byLobBu.media')}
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
            width: `${Math.max(labels.length * 60, 600)}px`,
            height,
            minWidth: '100%',
          }}
        />
      </Box>
    </Box>
  );
};
