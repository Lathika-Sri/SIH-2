export default function UploadReport({ onUpload }) {
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("report", file);

    fetch("http://localhost:5000/api/upload", {
      method: "POST",
      body: formData,
    })
      .then(() => onUpload())
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h3>📤 Upload Report</h3>
      <input type="file" onChange={handleUpload} />
    </div>
  );
}
