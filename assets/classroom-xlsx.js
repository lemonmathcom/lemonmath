import { strToU8, zipSync } from './vendor/fflate/browser.js';

const spreadsheet = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const officeRels = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const packageRels = 'http://schemas.openxmlformats.org/package/2006/relationships';
const contentTypes = 'http://schemas.openxmlformats.org/package/2006/content-types';
const spreadsheetType = 'application/vnd.openxmlformats-officedocument.spreadsheetml';
const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';

function text(value) {
  return String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
    .replace(/_x[0-9a-f]{4}_/gi, (escape) => '_x005F_' + escape.slice(1))
    .replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
}

const styles = `<styleSheet xmlns="${spreadsheet}">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFE89E"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

export function rosterXlsx(sheetName, headers, rows) {
  const grid = [headers, ...rows].map((row, index) => {
    const n = index + 1;
    // Use inline strings even for numeric-looking PINs and names that begin with = or +.
    const cells = row.map((value, col) => `<c r="${'ABC'[col]}${n}" s="${index ? 0 : 1}" t="inlineStr"><is><t xml:space="preserve">${text(value)}</t></is></c>`);
    return `<row r="${n}">${cells.join('')}</row>`;
  }).join('');
  const range = 'A1:C' + (rows.length + 1);
  const parts = {
    '[Content_Types].xml': `<Types xmlns="${contentTypes}">
      <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
      <Default Extension="xml" ContentType="application/xml"/>
      <Override PartName="/xl/workbook.xml" ContentType="${spreadsheetType}.sheet.main+xml"/>
      <Override PartName="/xl/worksheets/sheet1.xml" ContentType="${spreadsheetType}.worksheet+xml"/>
      <Override PartName="/xl/styles.xml" ContentType="${spreadsheetType}.styles+xml"/>
    </Types>`,
    '_rels/.rels': `<Relationships xmlns="${packageRels}">
      <Relationship Id="rId1" Type="${officeRels}/officeDocument" Target="xl/workbook.xml"/>
    </Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${spreadsheet}" xmlns:r="${officeRels}">
      <bookViews><workbookView/></bookViews>
      <sheets><sheet name="${text(sheetName)}" sheetId="1" r:id="rId1"/></sheets>
    </workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${packageRels}">
      <Relationship Id="rId1" Type="${officeRels}/worksheet" Target="worksheets/sheet1.xml"/>
      <Relationship Id="rId2" Type="${officeRels}/styles" Target="styles.xml"/>
    </Relationships>`,
    'xl/styles.xml': styles,
    'xl/worksheets/sheet1.xml': `<worksheet xmlns="${spreadsheet}">
      <dimension ref="${range}"/>
      <sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
      <sheetFormatPr defaultRowHeight="17"/>
      <cols><col min="1" max="1" width="42" customWidth="1"/><col min="2" max="2" width="35" customWidth="1"/><col min="3" max="3" width="16" customWidth="1"/></cols>
      <sheetData>${grid}</sheetData>
      <autoFilter ref="${range}"/>
    </worksheet>`
  };
  const archive = zipSync(Object.fromEntries(Object.entries(parts).map(([name, part]) => [name, strToU8(xml + part)])));
  return new Blob([archive], { type: spreadsheetType + '.sheet' });
}
