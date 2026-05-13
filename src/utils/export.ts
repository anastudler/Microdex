import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import { Microorganism } from '../types';
import { getDisplayName, formatDate } from './helpers';

// ─── JSON Export ──────────────────────────────────────────────────────────────
export function exportJSON(organism: Microorganism): void {
  const blob = new Blob([JSON.stringify(organism, null, 2)], {
    type: 'application/json',
  });
  saveAs(blob, `${getDisplayName(organism).replace(/\s/g, '_')}.json`);
}

// ─── PDF Export ───────────────────────────────────────────────────────────────
export function exportPDF(organism: Microorganism): void {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const name = getDisplayName(organism);
  const W = 210;
  const margin = 16;
  const col = margin;
  let y = 20;

  const LINE_H = 6;
  const SECTION_GAP = 4;

  function checkPage(need = 10) {
    if (y + need > 280) {
      pdf.addPage();
      y = 20;
    }
  }

  function heading(text: string) {
    checkPage(12);
    pdf.setFontSize(11).setFont('helvetica', 'bold').setTextColor(13, 148, 136);
    pdf.text(text.toUpperCase(), col, y);
    y += 1;
    pdf.setDrawColor(13, 148, 136);
    pdf.setLineWidth(0.3);
    pdf.line(col, y, W - margin, y);
    y += LINE_H;
  }

  function field(label: string, value: string | undefined) {
    if (!value?.trim()) return;
    checkPage(LINE_H * 2);
    pdf.setFontSize(8).setFont('helvetica', 'bold').setTextColor(100, 116, 139);
    pdf.text(label.toUpperCase(), col, y);
    y += 4;
    pdf.setFontSize(9).setFont('helvetica', 'normal').setTextColor(30, 30, 30);
    const lines = pdf.splitTextToSize(value, W - margin * 2);
    pdf.text(lines, col, y);
    y += lines.length * LINE_H + 1;
  }

  // Cover header
  pdf.setFillColor(5, 12, 20);
  pdf.rect(0, 0, W, 36, 'F');
  pdf.setFontSize(20).setFont('helvetica', 'bold').setTextColor(45, 212, 191);
  pdf.text('MICRODEX', col, 14);
  pdf.setFontSize(13).setFont('helvetica', 'italic').setTextColor(200, 200, 200);
  pdf.text(name, col, 24);
  pdf.setFontSize(8).setFont('helvetica', 'normal').setTextColor(100, 100, 100);
  pdf.text(`Dominio: ${organism.dominio}  ·  Generado: ${formatDate(new Date())}`, col, 32);
  y = 44;

  // Sections
  heading('Taxonomía');
  field('Phylum', organism.phylum);
  field('Clase', organism.clase);
  field('Orden', organism.orden);
  field('Familia', organism.familia);
  field('Género / Especie', `${organism.genero} ${organism.especie}`.trim());
  field('Nombre común', organism.nombreComun);
  y += SECTION_GAP;

  heading('Morfología');
  field('Morfología', organism.morfologia);
  field('Tinción', organism.tincion);
  field('Estructuras no comunes', organism.estructurasNoComunes);
  y += SECTION_GAP;

  heading('Fisiología');
  const f = organism.fisiologia;
  field('Metabolismo respiratorio', f.metabolismoRespiratorio);
  field('Nutrición', f.nutricion);
  field('Temperatura', f.temperatura);
  field('pH', f.pH);
  field('Tiempo de crecimiento', f.tiempoCrecimiento);
  field('Tiempo de incubación', f.tiempoIncubacion);
  field('Atmósfera', f.atmosfera);
  y += SECTION_GAP;

  heading('Cultivo');
  field('Descripción', organism.cultivo);
  y += SECTION_GAP;

  heading('Características macroscópicas');
  const m = organism.caracteristicasMacroscopicas;
  field('Morfología', m.morfologia);
  field('Color', m.color);
  field('Características diferenciales', m.caracteristicasDiferenciales);
  y += SECTION_GAP;

  heading('Asociación biológica');
  field('Hábitat', organism.asociacionBiologica.habitat);
  field('Relación', organism.asociacionBiologica.relacion);
  y += SECTION_GAP;

  heading('Patogenia');
  field('Mecanismo patógeno', organism.mecanismoPatogeno);
  field('Factores de virulencia', organism.factoresVirulencia);
  field('Adherencia', organism.adherencia);
  field('Invasión', organism.invasion);
  field('Toxinas', organism.toxinas);
  y += SECTION_GAP;

  heading('Clínica y bioseguridad');
  field('Principales enfermedades', organism.principalesEnfermedades);
  field('Grupo de riesgo', organism.grupoRiesgo);
  field('Laboratorio de bioseguridad', organism.laboratorioBioseguridad);
  field('Clasificación frente a agentes clínicos', organism.clasificacionAgentesClinicos);
  field('Antisépticos / Desinfectantes', organism.antisepticosDesinfectantes);
  field('Métodos apropiados', organism.metodosApropiados);
  field('Pruebas de susceptibilidad antimicrobiana', organism.pruebasSusceptibilidadAntimicrobiana);
  y += SECTION_GAP;

  if (organism.agentesVeterinaria?.length) {
    heading('Agentes veterinarios');
    organism.agentesVeterinaria.forEach((a, i) => {
      field(`Agente ${i + 1}`, a.agente);
      field('Hospedador', a.hospedador);
      field('Cuadro de enfermedad', a.cuadroEnfermedad);
      y += 2;
    });
  }

  pdf.save(`${name.replace(/\s/g, '_')}.pdf`);
}
