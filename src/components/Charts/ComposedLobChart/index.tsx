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

export interface CustomBarChartLobProps {
  labels?: string[];
  values?: number[];
  width?: string;
  height?: string;
}

export const CustomBarChartLob: React.FC<CustomBarChartLobProps> = ({
  labels = [],
  values = [],
  width = '100%',
  height = '380px',
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const axisColor = theme.palette.graphs.font;
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.EChartsType | null>(null);

  const translatedLabels = labels.map((label) => {
    switch (label) {
      case 'BELOW_75':
        return `${t('dashboard.cards.byLob.caption.below')} 75%`;
      case 'BELOW_85':
        return `${t('dashboard.cards.byLob.caption.below')} 85%`;
      case 'ABOVE_85':
        return `${t('dashboard.cards.byLob.caption.above')} 85%`;
      default:
        return label;
    }
  });

  // Definindo a cor com base nos labels
  const barColors = labels.map((label) => {
    switch (label) {
      case 'BELOW_75':
        return '#dc3545';
      case 'BELOW_85':
        return '#ffc107';
      case 'ABOVE_85':
        return '#28a745';
      default:
        return '#0050dc';
    }
  });

  useEffect(() => {
    if (chartRef.current && translatedLabels.length > 0 && values.length > 0) {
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
            return `${data.marker} ${t('dashboard.cards.byBu.tooltip.quantity')}: ${data.value}`;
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
          data: translatedLabels,
          axisLabel: {
            color: axisColor,
          },
        },
        yAxis: {
          type: 'value',
          axisLabel: {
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
            name: 'Valor',
            type: 'bar',
            data: values.map((val, index) => ({
              value: val,
              itemStyle: {
                color: barColors[index],
              },
            })),
            barWidth: '90%',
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
  }, [translatedLabels, values, barColors, t]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div
        style={{
          fontSize: '0.875rem',
          color: axisColor,
          marginLeft: '1rem',
          marginBottom: '-1.8rem',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {t('dashboard.cards.byBu.tooltip.quantity')}
      </div>
      <div ref={chartRef} style={{ width, maxWidth: width, height }} />
    </Box>
  );
};
