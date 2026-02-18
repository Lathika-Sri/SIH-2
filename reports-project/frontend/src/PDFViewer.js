import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.js?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

export default function PDFViewer({ fileUrl }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.2);

  return (
    <div style={{ border: "1px solid #ccc", marginTop: "10px" }}>
      <Document file={fileUrl} onLoadSuccess={({ numPages }) => setNumPages(numPages)}>
        <Page pageNumber={pageNumber} scale={scale} />
      </Document>

      <div style={{ marginTop: "10px" }}>
        <button disabled={pageNumber <= 1} onClick={() => setPageNumber(pageNumber - 1)}>⬅ Prev</button>
        <span> Page {pageNumber} of {numPages} </span>
        <button disabled={pageNumber >= numPages} onClick={() => setPageNumber(pageNumber + 1)}>Next ➡</button>
        <button onClick={() => setScale(scale + 0.2)}>🔍 Zoom In</button>
        <button onClick={() => setScale(scale - 0.2)}>🔎 Zoom Out</button>
      </div>
    </div>
  );
}
