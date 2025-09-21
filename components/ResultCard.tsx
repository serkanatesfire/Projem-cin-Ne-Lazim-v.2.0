import React from 'react';

interface ResultCardProps {
  label: string;
  value: number;
  isTotal?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ label, value, isTotal = false }) => {
  const formattedValue = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(value);

  if (isTotal) {
    return (
      <div className="bg-gradient-to-br from-orange-400 to-amber-500 text-white p-6 rounded-xl shadow-lg text-center my-4 transform hover:scale-105 transition-transform duration-300">
        <h4 className="text-lg font-bold">{label}</h4>
        <p className="text-4xl font-extrabold tracking-tight mt-1">{formattedValue}</p>
      </div>
    );
  }

  return (
    <div className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
      <span className="text-gray-600">{label}:</span>
      <span className="font-semibold text-gray-800 text-lg">{formattedValue}</span>
    </div>
  );
};

export default ResultCard;