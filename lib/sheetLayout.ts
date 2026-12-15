import { Program, ProgramExercise, getRIR } from "./programGenerator";

// Describes the whole exported sheet as a Google Sheets "create" request. Nothing here talks to
// Google, so it can be tested offline. One tab ("Program"): the Overview sits at the left and the
// 8 weeks run side by side to its right; inside each week the training days stack top to bottom. Nothing is frozen, so on a phone everything scrolls.

export interface GridRange {
  sheetId: number;
  startRowIndex: number;
  endRowIndex: number;
  startColumnIndex: number;
  endColumnIndex: number;
}

interface Rgb {
  red: number;
  green: number;
  blue: number;
}

interface Border {
  style: string;
  width: number;
  color: Rgb;
}

export interface CellData {
  userEnteredValue?: { stringValue?: string; numberValue?: number; formulaValue?: string };
  userEnteredFormat?: {
    backgroundColor: Rgb;
    horizontalAlignment: string;
    verticalAlignment: string;
    wrapStrategy: string;
    textFormat: { fontFamily: string; fontSize: number; bold: boolean; foregroundColor: Rgb };
    borders?: { top: Border; bottom: Border; left: Border; right: Border };
    numberFormat?: { type: string; pattern: string };
  };
  dataValidation?: {
    condition: { type: string; values: { userEnteredValue: string }[] };
    showCustomUi: boolean;
    strict: boolean;
  };
}

export interface SheetSpec {
  properties: { title: string };
  sheets: {
    properties: {
      sheetId: number;
      title: string;
      gridProperties: { rowCount: number; columnCount: number; hideGridlines: boolean };
      tabColorStyle: { rgbColor: Rgb };
    };
    data: {
      startRow: number;
      startColumn: number;
      rowData: { values: CellData[] }[];
      rowMetadata: { pixelSize: number }[];
      columnMetadata: { pixelSize: number }[];
    }[];
    merges: GridRange[];
  }[];
}

export interface SheetLayout {
  spreadsheet: SheetSpec;
  // The "Progressed Load/Reps?" cells of every week - the colors for Yes / No / Maintained are
  // applied to these after the sheet is created.
  progressRanges: GridRange[];
}

export const PROGRESS_OPTIONS = ["Yes", "No", "Maintained"];

export const COLORS = {
  black: "#000000",
  white: "#FFFFFF",
  text: "#111827",
  // The EGOHLIFT signature green (the same green as the logo). Text on top of it is near-black.
  emerald: "#34D399",
  emeraldBright: "#34D399",
  onGreen: "#0B0E14",
  header: "#111827",
  day: "#4B5563",
  border: "#9CA3AF",
  input: "#E9FBF3",
  yes: "#166534",
  no: "#B91C1C",
  maintained: "#1D4ED8"
};

export const PROGRESS_COLORS: Record<string, string> = {
  Yes: COLORS.yes,
  No: COLORS.no,
  Maintained: COLORS.maintained
};


// The overview title and the week banners use Alfa Slab One; everything else uses Nunito (bold).
export const DISPLAY_FONT = "Alfa Slab One";
const FONT = "Nunito";
const FONT_SIZE = 10;
const TITLE_SIZE = 14;
const BANNER_SIZE = 18;

// Column map. The black panel has a thin margin column on each side of the Overview.
export const SHEET_ID = 0;
export const WEEKS = 8;
const COL_MARGIN_LEFT = 0;
const COL_LABEL = 1;
const COL_VALUE = 2;
const COL_MARGIN_RIGHT = 3;
const COL_GAP = 4;
export const WEEK_START = 5;

export const COLUMN_HEADERS = [
  "Exercise",
  "Sets",
  "Reps",
  "Intensity (RIR)",
  "Weight x Reps",
  "RIR",
  "Progressed Load/Reps?",
  "Notes"
];
// Wide enough that names and headers fit on one line, with extra room to type in Weight x Reps and
// Notes. Order matches COLUMN_HEADERS.
export const WEEK_COL_WIDTHS = [340, 50, 64, 130, 170, 64, 180, 260];
const BLOCK_COLS = WEEK_COL_WIDTHS.length;
const WEEK_SPACER_WIDTH = 28;

export const ROW_HEIGHT = 40;
export const BANNER_HEIGHT = 56;
// The logo sits above the overview, in the first three rows of the left panel.
export const LOGO_ROWS = 3;
// The overview title is two rows tall (room for a long name), then the details follow.
export const OVERVIEW_ROWS = 16 + LOGO_ROWS + 1;
export const OVERVIEW_WIDTHS = { margin: 14, label: 120, value: 170 };

export const HOW_TO_1 = "1. Perform the exercises to the prescribed RIR for the week - Intensity (RIR)";
export const HOW_TO_2 = "2. Log your training - Weight x Reps, RIR (achieved), Notes (if any)";
export const RIR_EXPLANATION =
  "RIR = reps in reserve (no. of clean reps you could have performed with standardized form)";

// 0 -> A, 25 -> Z, 26 -> AA ...
export function columnLetter(index: number): string {
  let n = index + 1;
  let letters = "";
  while (n > 0) {
    const rest = (n - 1) % 26;
    letters = String.fromCharCode(65 + rest) + letters;
    n = Math.floor((n - 1) / 26);
  }
  return letters;
}

export function weekStartCol(week: number): number {
  return WEEK_START + (week - 1) * (BLOCK_COLS + 1);
}

export function titleFor(firstName?: string | null): string {
  const name = (firstName ?? "").trim().slice(0, 14);
  return name ? `${name}\u2019s Program` : "Your Program";
}

// "FB" for the full-body splits, "U/L" for upper/lower.
export function splitShort(program: Program): string {
  return program.split === "upper_lower_4" ? "U/L" : "FB";
}

// Name of the tab, e.g. "Ethan program 3x FB" (or "Your program 3x U/L" with no name).
export function tabTitleFor(firstName: string | null | undefined, program: Program): string {
  const name = (firstName ?? "").trim().slice(0, 30);
  return `${name || "Your"} program ${program.trainingDays}x ${splitShort(program)}`;
}

// "1 Dec 2026" - the day the sheet was made (Singapore time).
export function dateLabel(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Singapore" })
    .format(date)
    .replace(/\./g, "");
}

// Name of the file in the person's Google Drive, e.g. "Ethan 3x FB program - 1 Dec 2026". With no
// name it starts with "My". The first name comes from the email signup once that exists, and
// from the Google sign-in until then.
export function fileTitleFor(firstName: string | null | undefined, program: Program, date: Date = new Date()): string {
  const name = (firstName ?? "").trim().slice(0, 30);
  return `${name || "My"} ${program.trainingDays}x ${splitShort(program)} program - ${dateLabel(date)}`;
}

export function rgb(hex: string): Rgb {
  return {
    red: parseInt(hex.slice(1, 3), 16) / 255,
    green: parseInt(hex.slice(3, 5), 16) / 255,
    blue: parseInt(hex.slice(5, 7), 16) / 255
  };
}

export interface CellSpec {
  text?: string;
  num?: number;
  formula?: string;
  font?: string;
  numberFormat?: { type: string; pattern: string };
  listValidation?: string[];
  bg?: string;
  color?: string;
  bold?: boolean;
  size?: number;
  align?: "LEFT" | "CENTER" | "RIGHT";
  border?: boolean;
  validation?: boolean;
}

export function toCellData(spec: CellSpec | undefined): CellData {
  if (!spec) return {};
  const cell: CellData = {};
  if (spec.text !== undefined) cell.userEnteredValue = { stringValue: spec.text };
  else if (spec.formula !== undefined) cell.userEnteredValue = { formulaValue: spec.formula };
  else if (spec.num !== undefined) cell.userEnteredValue = { numberValue: spec.num };
  const side: Border = { style: "SOLID", width: 1, color: rgb(COLORS.border) };
  cell.userEnteredFormat = {
    backgroundColor: rgb(spec.bg ?? COLORS.white),
    horizontalAlignment: spec.align ?? "CENTER",
    verticalAlignment: "MIDDLE",
    wrapStrategy: "WRAP",
    textFormat: {
      fontFamily: spec.font ?? FONT,
      fontSize: spec.size ?? FONT_SIZE,
      // Everything is bold, except the display font (Alfa Slab One is already a heavy face).
      bold: spec.bold ?? spec.font !== DISPLAY_FONT,
      foregroundColor: rgb(spec.color ?? COLORS.text)
    }
  };
  if (spec.border) cell.userEnteredFormat.borders = { top: side, bottom: side, left: side, right: side };
  if (spec.numberFormat) cell.userEnteredFormat.numberFormat = spec.numberFormat;
  if (spec.validation || spec.listValidation) {
    const options = spec.listValidation ?? PROGRESS_OPTIONS;
    cell.dataValidation = {
      condition: { type: "ONE_OF_LIST", values: options.map((v) => ({ userEnteredValue: v })) },
      showCustomUi: true,
      strict: true
    };
  }
  return cell;
}

export interface Session {
  name: string;
  exercises: ProgramExercise[];
}

// One table per training day, stacked top to bottom inside each week. The rules build a single
// full-body session (and a single upper and lower session), so the extra days repeat the same
// exercises, each with its own table to log in. Edits made on the site (swaps, removals) carry
// into every copy.
//   3 days: Full Body A, B, C      2 days: Full Body A, B
//   4 days: Upper A, Lower A, Upper B, Lower B
export function sessionsFor(program: Program, workouts: Record<string, ProgramExercise[]>): Session[] {
  if (program.split === "upper_lower_4") {
    const upper = workouts["Upper A"];
    const lower = workouts["Lower A"];
    if (upper && lower) {
      return [
        { name: "Upper A", exercises: upper },
        { name: "Lower A", exercises: lower },
        { name: "Upper B", exercises: upper },
        { name: "Lower B", exercises: lower }
      ];
    }
  } else {
    const base = workouts["Full Body A"];
    if (base) {
      const letters = program.split === "full_body_3" ? ["A", "B", "C"] : ["A", "B"];
      return letters.map((letter) => ({ name: `Full Body ${letter}`, exercises: base }));
    }
  }
  return Object.entries(workouts).map(([name, exercises]) => ({ name, exercises }));
}

function priorityLabel(priorities: string[]): string {
  if (priorities.length === 0) return "Balanced";
  return priorities.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" / ");
}

export interface LayoutOptions {
  title: string;
  firstName?: string | null;
  // Full web address of the logo picture (a PNG on this site). Shown above the overview with
  // Google's IMAGE() formula. Without it, the logo area shows the name as text.
  logoUrl?: string;
}

export interface GridTools {
  grid: (CellSpec | undefined)[][];
  merges: GridRange[];
  progressRanges: GridRange[];
  put: (r: number, c: number, spec: CellSpec) => void;
  putMerged: (r1: number, r2: number, c1: number, c2: number, spec: CellSpec) => void;
}

export function createGridTools(rowCount: number, columnCount: number, sheetId: number = SHEET_ID): GridTools {
  const grid: (CellSpec | undefined)[][] = [];
  for (let r = 0; r < rowCount; r++) grid.push(new Array<CellSpec | undefined>(columnCount).fill(undefined));
  const merges: GridRange[] = [];
  const progressRanges: GridRange[] = [];

  const put = (r: number, c: number, spec: CellSpec) => {
    grid[r][c] = spec;
  };

  // Fills every cell of a rectangle with the same look and merges it; only the top-left cell keeps
  // the text, so borders and fill are consistent across the merged area.
  const putMerged = (r1: number, r2: number, c1: number, c2: number, spec: CellSpec) => {
    for (let r = r1; r < r2; r++) {
      for (let c = c1; c < c2; c++) {
        put(r, c, r === r1 && c === c1 ? spec : { ...spec, text: undefined, num: undefined, formula: undefined });
      }
    }
    if (r2 - r1 > 1 || c2 - c1 > 1) {
      merges.push({
        sheetId,
        startRowIndex: r1,
        endRowIndex: r2,
        startColumnIndex: c1,
        endColumnIndex: c2
      });
    }
  };

  return { grid, merges, progressRanges, put, putMerged };
}

// The 8 weeks side by side to the right of the left panel: a banner, then for every training day
// a day bar, a header row and one row per exercise. Shared by the lead magnet and coaching sheets.
export function placeWeeks(tools: GridTools, sessions: Session[], options: { bannerFont?: string } = {}): void {
  const { put, putMerged, progressRanges } = tools;
  for (let week = 1; week <= WEEKS; week++) {
    const c0 = weekStartCol(week);
    putMerged(0, 1, c0, c0 + BLOCK_COLS, {
      text: `Week ${week}`,
      bg: COLORS.emerald,
      color: COLORS.onGreen,
      size: BANNER_SIZE,
      align: "CENTER",
      font: options.bannerFont
    });

    let r = 1;
    const rir = getRIR(week);
    sessions.forEach(({ name: dayName, exercises }) => {
      putMerged(r, r + 1, c0, c0 + BLOCK_COLS, {
        text: dayName,
        bg: COLORS.day,
        color: COLORS.white,
        bold: true
      });
      r++;

      COLUMN_HEADERS.forEach((header, i) => {
        put(r, c0 + i, { text: header, bg: COLORS.header, color: COLORS.white, bold: true, border: true });
      });
      r++;

      const firstExerciseRow = r;
      exercises.forEach((ex) => {
        put(r, c0 + 0, { text: ex.exerciseName, bold: true, border: true });
        put(r, c0 + 1, { num: ex.sets, border: true });
        put(r, c0 + 2, { text: `${ex.repMin}-${ex.repMax}`, border: true });
        put(r, c0 + 3, { text: rir, border: true });
        put(r, c0 + 4, { bg: COLORS.input, border: true });
        put(r, c0 + 5, { bg: COLORS.input, border: true });
        put(r, c0 + 6, { bg: COLORS.input, border: true, validation: true });
        put(r, c0 + 7, { bg: COLORS.input, border: true });
        r++;
      });
      if (r > firstExerciseRow) {
        progressRanges.push({
          sheetId: SHEET_ID,
          startRowIndex: firstExerciseRow,
          endRowIndex: r,
          startColumnIndex: c0 + 6,
          endColumnIndex: c0 + 7
        });
      }
    });
  }
}

export interface LeftWidths {
  margin: number;
  label: number;
  value: number;
}

export type SheetEntry = SheetSpec["sheets"][number];

// Turns one filled-in grid into one tab of the Google Sheets "create" request.
export function gridToSheet(
  tools: GridTools,
  options: { sheetId: number; tabTitle: string; columnWidths: number[]; rowHeights: number[] }
): SheetEntry {
  const { grid, merges } = tools;
  return {
    properties: {
      sheetId: options.sheetId,
      title: options.tabTitle,
      gridProperties: { rowCount: grid.length, columnCount: grid[0].length, hideGridlines: true },
      tabColorStyle: { rgbColor: rgb(COLORS.emerald) }
    },
    data: [
      {
        startRow: 0,
        startColumn: 0,
        rowData: grid.map((row) => ({ values: row.map((spec) => toCellData(spec)) })),
        rowMetadata: options.rowHeights.map((pixelSize) => ({ pixelSize })),
        columnMetadata: options.columnWidths.map((pixelSize) => ({ pixelSize }))
      }
    ],
    merges
  };
}

// Turns the lifting-sheet grid into the whole Google Sheets "create" request (one tab).
export function assembleSheet(
  tools: GridTools,
  options: { title: string; tabTitle: string; leftWidths: LeftWidths }
): SheetLayout {
  const { margin, label, value } = options.leftWidths;
  const columnWidths: number[] = [margin, label, value, margin, WEEK_SPACER_WIDTH];
  for (let week = 1; week <= WEEKS; week++) {
    WEEK_COL_WIDTHS.forEach((w) => columnWidths.push(w));
    if (week < WEEKS) columnWidths.push(WEEK_SPACER_WIDTH);
  }
  const rowHeights = tools.grid.map((_, r) => (r === 0 ? BANNER_HEIGHT : ROW_HEIGHT));

  return {
    spreadsheet: {
      properties: { title: options.title },
      sheets: [gridToSheet(tools, { sheetId: SHEET_ID, tabTitle: options.tabTitle, columnWidths, rowHeights })]
    },
    progressRanges: tools.progressRanges
  };
}

export function buildProgramSheet(
  program: Program,
  workouts: Record<string, ProgramExercise[]>,
  options: LayoutOptions
): SheetLayout {
  const columnCount = weekStartCol(WEEKS) + BLOCK_COLS;

  // How many rows one week needs: a banner, then for every workout day a day bar, a header row and
  // one row per exercise. Every week has the same shape, so they line up across the sheet.
  const sessions = sessionsFor(program, workouts);
  let weekRows = 1;
  sessions.forEach((session) => {
    weekRows += 2 + session.exercises.length;
  });
  const rowCount = Math.max(OVERVIEW_ROWS, weekRows);

  const tools = createGridTools(rowCount, columnCount);
  const { put, putMerged } = tools;

  // ---- Overview (left) ----
  for (let r = 0; r < OVERVIEW_ROWS; r++) {
    put(r, COL_MARGIN_LEFT, { bg: COLORS.black });
    put(r, COL_MARGIN_RIGHT, { bg: COLORS.black });
  }

  // The logo, on black, across the whole width of the left panel (rows 0 to LOGO_ROWS - 1).
  const o = LOGO_ROWS + 1; // the overview details start under the two-row title
  if (options.logoUrl) {
    putMerged(0, LOGO_ROWS, COL_MARGIN_LEFT, COL_MARGIN_RIGHT + 1, {
      formula: `=IMAGE("${options.logoUrl}",1)`,
      bg: COLORS.black
    });
  } else {
    putMerged(0, LOGO_ROWS, COL_MARGIN_LEFT, COL_MARGIN_RIGHT + 1, {
      text: "EGOHLIFT COACHING",
      bg: COLORS.black,
      color: COLORS.emeraldBright,
      size: TITLE_SIZE,
      font: DISPLAY_FONT
    });
  }

  putMerged(LOGO_ROWS, o + 1, COL_LABEL, COL_MARGIN_RIGHT, {
    text: titleFor(options.firstName),
    bg: COLORS.black,
    color: COLORS.emeraldBright,
    size: TITLE_SIZE,
    font: DISPLAY_FONT
  });

  const detail = (r: number, label: string, value: string) => {
    put(r, COL_LABEL, { text: label, bg: COLORS.day, color: COLORS.white, border: true });
    put(r, COL_VALUE, { text: value, border: true });
  };
  detail(o + 1, "Split", program.split === "upper_lower_4" ? "Upper / Lower" : "Full Body");
  detail(o + 2, "Training days", `${program.trainingDays}x/week`);
  detail(o + 3, "Priority", priorityLabel(program.priorities));

  const sectionHeader = (r: number, text: string) =>
    putMerged(r, r + 1, COL_LABEL, COL_MARGIN_RIGHT, {
      text,
      bg: COLORS.emerald,
      color: COLORS.onGreen,
      border: true
    });
  const paragraph = (r1: number, r2: number, text: string) =>
    putMerged(r1, r2, COL_LABEL, COL_MARGIN_RIGHT, { text, border: true });

  sectionHeader(o + 4, "How to use");
  paragraph(o + 5, o + 7, HOW_TO_1);
  paragraph(o + 7, o + 9, HOW_TO_2);

  sectionHeader(o + 9, "RIR by week");
  put(o + 10, COL_LABEL, { text: "Weeks", bg: COLORS.day, color: COLORS.white, border: true });
  put(o + 10, COL_VALUE, { text: "RIR", bg: COLORS.day, color: COLORS.white, border: true });
  const rirRow = (r: number, label: string, week: number) => {
    put(r, COL_LABEL, { text: label, border: true });
    put(r, COL_VALUE, { text: getRIR(week), border: true });
  };
  rirRow(o + 11, "Week 1", 1);
  rirRow(o + 12, "Weeks 2-5", 2);
  rirRow(o + 13, "Weeks 6-8", 6);
  paragraph(o + 14, o + 16, RIR_EXPLANATION);

  placeWeeks(tools, sessions, { bannerFont: DISPLAY_FONT });

  return assembleSheet(tools, {
    title: options.title,
    tabTitle: tabTitleFor(options.firstName, program),
    leftWidths: OVERVIEW_WIDTHS
  });
}

// Yes / No / Maintained turn the dropdown cell green / red / blue. Sent after the sheet exists.
export function buildProgressColorRequests(ranges: GridRange[]) {
  return PROGRESS_OPTIONS.map((option, index) => ({
    addConditionalFormatRule: {
      index,
      rule: {
        ranges,
        booleanRule: {
          condition: { type: "TEXT_EQ", values: [{ userEnteredValue: option }] },
          format: {
            backgroundColor: rgb(PROGRESS_COLORS[option]),
            textFormat: { foregroundColor: rgb(COLORS.white), bold: true }
          }
        }
      }
    }
  }));
}
