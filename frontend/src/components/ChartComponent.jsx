// frontend/src/components/ChartComponent.jsx
import React from 'react';
import '../styles/global.css';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar,
} from 'recharts';

const ChartComponent = ({ type = 'line', data = [], height = 240, dataKey = 'value', xKey = 'name', color = '#4eb8dd' }) => {
  if (!Array.isArray(data) || data.length === 0) {
    // placeholder skeleton
    const placeholder = Array.from({ length: 6 }, (_, i) => ({ name: `T${i + 1}`, value: Math.round(Math.random() * 100) }));
    data = placeholder;
  }

  return (
    <div className="chart-card" style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'bar' ? (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip />
            <Bar dataKey={dataKey} fill={color} />
          </BarChart>
        ) : (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={xKey} />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartComponent;
