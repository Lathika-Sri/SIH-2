"use client";
import { useEffect, useState } from "react";

type Report = {
  id: number;
  name: string;
  status: string;
};

export default function ReportsDashboard() {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/reports")
      .then((res) => res.json())
      .then((data: Report[]) => setReports(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📊 Reports Dashboard</h1>
      <ul className="space-y-2">
        {reports.map((report) => (
          <li key={report.id} className="p-2 bg-gray-100 rounded">
            {report.name} - {report.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
