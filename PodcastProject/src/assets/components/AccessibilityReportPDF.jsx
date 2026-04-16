import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFDownloadLink
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    lineHeight: 1.6,
    fontFamily: "Helvetica"
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
    fontWeight: "bold"
  },
  sectionTitle: {
    fontSize: 14,
    marginTop: 15,
    marginBottom: 8,
    fontWeight: "bold"
  },
  paragraph: {
    marginBottom: 8
  },
  bullet: {
    marginLeft: 10,
    marginBottom: 4
  }
});

const AccessibilityReportDocument = () => {
  const fecha = new Date().toLocaleDateString();

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>
          Informe de Auditoría de Accesibilidad Web
        </Text>

        <Text style={styles.paragraph}>Proyecto desarrollado en React</Text>
        <Text style={styles.paragraph}>Autor: Carles Salvany Fornons</Text>
        <Text style={styles.paragraph}>Fecha: {fecha}</Text>
        <Text style={styles.paragraph}>
          URL del proyecto: https://http://localhost:5173/
        </Text>

        <Text style={styles.sectionTitle}>Introducción</Text>
        <Text style={styles.paragraph}>
          Este documento presenta la auditoría de accesibilidad realizada sobre la
          web desarrollada con React. El objetivo del análisis ha sido verificar
          el cumplimiento de los criterios WCAG 2.2 nivel AA y aplicar las
          correcciones necesarias para mejorar la accesibilidad de la interfaz.
        </Text>

        <Text style={styles.sectionTitle}>Marco conceptual aplicado</Text>
        <Text style={styles.paragraph}>
          La accesibilidad web se basa en cuatro principios fundamentales
          conocidos como POUR.
        </Text>

        <Text style={styles.paragraph}>Perceptible</Text>
        <Text style={styles.paragraph}>
          El contenido debe poder percibirse por todos los usuarios.
        </Text>

        <Text style={styles.paragraph}>Operable</Text>
        <Text style={styles.paragraph}>
          La interfaz debe poder utilizarse mediante teclado y foco visible.
        </Text>

        <Text style={styles.paragraph}>Comprensible</Text>
        <Text style={styles.paragraph}>
          El contenido debe ser claro y los errores explicativos.
        </Text>

        <Text style={styles.paragraph}>Robusto</Text>
        <Text style={styles.paragraph}>
          Uso correcto de HTML semántico y atributos ARIA.
        </Text>

        <Text style={styles.sectionTitle}>Auditoría inicial</Text>
        <Text style={styles.paragraph}>
          Puntuación de accesibilidad Lighthouse: 72/100
        </Text>

        <Text style={styles.bullet}>• Imágenes sin atributo alt</Text>
        <Text style={styles.bullet}>• Contraste insuficiente</Text>
        <Text style={styles.bullet}>• Inputs sin label</Text>
        <Text style={styles.bullet}>• Falta “Saltar al contenido”</Text>
        <Text style={styles.bullet}>• Foco no visible</Text>

        <Text style={styles.sectionTitle}>Correcciones implementadas</Text>
        <Text style={styles.bullet}>• Uso de header, nav, main y footer</Text>
        <Text style={styles.bullet}>• Un único h1 por página</Text>
        <Text style={styles.bullet}>• Texto alternativo en imágenes</Text>
        <Text style={styles.bullet}>• Formulario accesible con label</Text>
        <Text style={styles.bullet}>• aria-live en mensajes dinámicos</Text>
        <Text style={styles.bullet}>• Enlace Saltar al contenido</Text>
        <Text style={styles.bullet}>• Contraste mínimo 4.5:1</Text>
      </Page>
    </Document>
  );
};

export default AccessibilityReportDocument;