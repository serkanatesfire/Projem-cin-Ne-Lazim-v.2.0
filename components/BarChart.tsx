
import React from 'react';
import type { ChartDataItem } from '../types';

interface BarChartProps {
  data: ChartDataItem[];
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
  const maxValue = Math.max(...data.map(item => item.value), 1); // Avoid division by zero

  return (
    <div className="mt-6">
      <h4 className="text-lg font-semibold text-gray-800 mb-3 text-center">Maliyet Dağılımı</h4>
      <div className="w-full bg-gray-100 p-4 rounded-lg flex justify-around items-end h-64">
        {data.map((item, index) => {
          const heightPercentage = (item.value / maxValue) * 100;
          return (
            <div key={index} className="flex flex-col items-center w-1/5">
              <div
                className="w-full rounded-t-md transition-all duration-700 ease-out"
                style={{ height: `${heightPercentage}%`, backgroundColor: item.color }}
              ></div>
              <span className="text-xs mt-2 text-gray-600 font-medium text-center">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BarChart;
