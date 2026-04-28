import { useEffect, useState } from 'react';
import './OrderChart.css';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import axios from 'axios';

const OrderChart = () => {

    const [startDate, setStartDate] = useState('2025-05-14');
    const [endDate, setEndDate] = useState('2025-05-16');
    const [dates, setDates] = useState([]);
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const dateArray = [];
        console.log(startDate);
        console.log(endDate);
        const currentDate = new Date(startDate);

        while (currentDate <= new Date(endDate)) {
            const dateStr = currentDate.toISOString().split('T')[0];
            dateArray.push(dateStr);
            currentDate.setDate(currentDate.getDate() + 1);
        }

        setDates(dateArray);

    }, [startDate, endDate]);

    useEffect(() => {
        const fetchOrders = async () => {
            const data = [];

            for (let date of dates) {
                try {

                    const response = await axios.post('http://localhost:9000/order/date', {
                        date: date
                    });

                    data.push({ date, orders: response.data });

                } catch (err) {
                    console.error("Unable to get orders!", err);
                    data.push({ date, orders: 0 });
                }
            }

            setChartData(data);
        }

        fetchOrders();
    }, [dates]);

    return (
        <div className="order-chart-area">
            <div className="header-text">
                Order stats
            </div>
            <div className="date-inputs">
                <div className="date-button">
                    <div className="date-text">
                        start date
                    </div>
                    <input className='date-input' value={startDate} onChange={(e) => setStartDate(e.target.value)} type="date" />
                </div>
                <div className="date-button">
                    <div className="date-text">
                        end date
                    </div>
                <input className='date-input' value={endDate} onChange={(e) => setEndDate(e.target.value)} type="date" />
                </div>
            </div>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="orders" fill="#8410a8" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default OrderChart;