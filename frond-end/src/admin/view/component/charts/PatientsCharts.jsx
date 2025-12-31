import { useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import ChooseDate from "../datepicker/ChooseDate";
import { usePatientStore } from "../../../../store/PatientStore";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

export default function DateFilteredChart() {
  const count = usePatientStore((state) => state.count);
  const getCountPatients = usePatientStore((state) => state.getCountPatients);

  const [selectedRange, setSelectedRange] = useState([null, null]);

  useEffect(() => {
    getCountPatients();
  }, []);

  const getAllDates = (start, end) => {
    const dates = [];
    let current = new Date(start);
    while (current <= end) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  const chartData = (() => {
    if (selectedRange[0] && selectedRange[1]) {
      const [start, end] = selectedRange;
      const allDates = getAllDates(start, end);

      return allDates.map((d) => {
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();
        const formatted = `${day}-${month}-${year}`;

        const item = count.find(
          (c) => new Date(c.date).toDateString() === d.toDateString()
        );

        return {
          date: formatted,
          count: item ? item.count : 0
        };
      });
    } else if (count.length > 0) {
      return [...count].slice(-7).map((item) => {
        const d = new Date(item.date);
        const day = String(d.getDate()).padStart(2, "0");
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const year = d.getFullYear();
        return {
          date: `${day}-${month}-${year}`,
          count: item.count
        };
      });
    } else {
      return [];
    }
  })();

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-white shadow-lg rounded-xl">
      <h1 className="text-3xl font-bold text-indigo-600 text-center mb-5">
        Biểu đồ bệnh nhân
      </h1>

      <div className="flex flex-col gap-5 mb-5">
        <ChooseDate setSelectedRange={setSelectedRange} />

        <div className="w-full" style={{ minHeight: 400 }}>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 5, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="4 4" stroke="#e0e0e0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 14, fill: "#333" }}
                tickLine={false}
                angle={-13}
                textAnchor="end"
              />
              <YAxis
                tick={{ fontSize: 14, fill: "#333" }}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#f9f9f9",
                  borderRadius: "8px",
                  border: "1px solid #ddd"
                }}
                itemStyle={{ color: "#555" }}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#6c5ce7"
                strokeWidth={3}
                dot={{ r: 6, fill: "#6c5ce7", stroke: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}