import React from 'react';
import type { ExperimentDataPoint } from '../types';

interface DataTableProps {
  data: ExperimentDataPoint[];
}

export const DataTable: React.FC<DataTableProps> = ({ data }) => {
  return (
    <div className="flex flex-col h-full">
      <h2 className="text-xl font-bold text-slate-800 mb-4">실험 결과</h2>
      <div className="flex-grow overflow-y-auto border border-slate-200 rounded-lg">
        <table className="w-full text-sm text-left text-slate-600">
          <thead className="text-xs text-slate-700 uppercase bg-slate-100 sticky top-0">
            <tr>
              <th scope="col" className="px-6 py-3">
                섭씨 온도 (°C)
              </th>
              <th scope="col" className="px-6 py-3">
                부피 (mL)
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((point, index) => (
              <tr key={index} className="bg-white border-b hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">
                  {point.tempC}
                </td>
                <td className="px-6 py-4">
                  {point.volume}
                </td>
              </tr>
            ))}
             {data.length === 0 && (
                <tr>
                    <td colSpan={2} className="text-center py-10 text-slate-500">
                        실험을 시작하여 데이터를 기록하세요.
                    </td>
                </tr>
             )}
          </tbody>
        </table>
      </div>
      <div className="mt-4 p-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 rounded-r-lg">
        <h3 className="font-bold">학습 활동</h3>
        <p>위 표의 데이터를 사용하여 교과서나 노트에 <strong>온도-부피 그래프</strong>를 직접 그려보세요!</p>
      </div>
    </div>
  );
};