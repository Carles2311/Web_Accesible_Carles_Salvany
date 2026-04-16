import React from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import AccessibilityReportDocument from "./AccessibilityReportPDF";

export default function DownloadPDFButton() {
  return (
    <PDFDownloadLink
      document={<AccessibilityReportDocument />}
      fileName="informe-accesibilidad.pdf"
    >
      {({ loading }) =>
        loading ? "Generando PDF..." : "Descargar informe en PDF"
      }
    </PDFDownloadLink>
  );
}