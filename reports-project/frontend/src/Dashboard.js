// src/Dashboard.js
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [reports, setReports] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  // fetch list
  const fetchReports = async () => {
    try {
      const res = await axios.get(`${API}/api/reports`);
      setReports(res.data || []);
    } catch (err) {
      console.error("fetchReports error:", err);
      alert("Failed to fetch reports. Check backend is running.");
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // file chooser handler
  const onChoose = (e) => {
    const f = e.target.files[0];
    setFile(f || null);
    setFileName(f ? f.name : "");
  };

  // upload
  const handleUpload = async () => {
    if (!file) return alert("Choose a PDF to upload.");
    setLoading(true);
    const form = new FormData();
    form.append("file", file);

    try {
      await axios.post(`${API}/api/upload`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFile(null);
      setFileName("");
      await fetchReports(); // refresh immediately
      alert("Upload successful");
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed. Check backend console and service worker is unregistered.");
    } finally {
      setLoading(false);
    }
  };

  // delete
  const handleDelete = async (name) => {
    if (!window.confirm(`Delete "${name}" ?`)) return;
    try {
      // encode filename for URL
      await axios.delete(`${API}/api/reports/${encodeURIComponent(name)}`);
      setSelectedUrl((u) => {
        // if inline viewing the deleted file, close viewer
        if (!u) return u;
        return u.includes(encodeURIComponent(name)) ? null : u;
      });
      await fetchReports();
      alert("Deleted");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Delete failed");
    }
  };

  // helper to build safe file URL
  const fileUrl = (name) => `${API}/uploads/${encodeURIComponent(name)}`;

  return (
    <div style={{ maxWidth: 900, margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: 28 }}>📊 Real Time Reports</h1>

      {/* Upload UI */}
      <div style={{ marginTop: 12, marginBottom: 18 }}>
        <input type="file" accept="application/pdf" onChange={onChoose} />
        <button onClick={handleUpload} disabled={loading} style={{ marginLeft: 10 }}>
          {loading ? "Uploading..." : "Upload"}
        </button>
        <span style={{ marginLeft: 12 }}>{fileName}</span>
      </div>

      {/* Reports list */}
      <h2 style={{ fontSize: 20 }}>Available Reports</h2>
      {reports.length === 0 && <p>No reports found</p>}
      <ul style={{ listStyle: "disc", paddingLeft: 20 }}>
        {reports.map((r) => (
          <li key={r.name} style={{ marginBottom: 10 }}>
            <strong>{r.name}</strong>{" "}
            <button onClick={() => setSelectedUrl(fileUrl(r.name))} style={{ marginLeft: 8 }}>
              View Inline
            </button>
            <button
              onClick={() => window.open(fileUrl(r.name), "_blank")}
              style={{ marginLeft: 6 }}
            >
              Open in New Tab
            </button>
            <a href={fileUrl(r.name)} download style={{ marginLeft: 6 }}>
              <button>Download</button>
            </a>
            <button onClick={() => handleDelete(r.name)} style={{ marginLeft: 6, color: "red" }}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Inline viewer */}
      {selectedUrl && (
        <div style={{ marginTop: 20 }}>
          <h3>Viewing Inline</h3>
          <iframe src={selectedUrl} title="PDF Inline" width="100%" height={600} style={{ border: "1px solid #ccc" }}></iframe>
          <div style={{ marginTop: 8 }}>
            <button onClick={() => setSelectedUrl(null)}>Close Viewer</button>
          </div>
        </div>
      )}

      {/* Simple chart: total reports */}
      <div style={{ marginTop: 28 }}>
        <h3>Reports Summary</h3>
        <p>Total reports: <strong>{reports.length}</strong></p>
      </div>
    </div>
  );
}
