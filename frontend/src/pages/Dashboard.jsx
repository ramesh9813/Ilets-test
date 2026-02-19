import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const data = {
    labels: ['Attempt 1', 'Attempt 2', 'Attempt 3', 'Attempt 4', 'Attempt 5'],
    datasets: [
      {
        label: 'Writing Score',
        data: [6.0, 6.5, 7.0, 6.5, 7.5],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
      {
        label: 'Speaking Score',
        data: [5.5, 6.0, 6.5, 7.0, 7.0],
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
      {
        label: 'Reading Score',
        data: [6.5, 7.0, 7.5, 8.0, 8.0],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
      {
        label: 'Listening Score',
        data: [6.0, 6.5, 7.0, 7.5, 8.0],
        borderColor: 'rgb(153, 102, 255)',
        backgroundColor: 'rgba(153, 102, 255, 0.5)',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Recent Test Performance' },
    },
    scales: {
      y: {
        min: 0,
        max: 9,
      }
    }
  };

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="chart-container" style={{ height: '400px', width: '100%' }}>
        <Line options={options} data={data} />
      </div>
    </div>
  );
};

export default Dashboard;
