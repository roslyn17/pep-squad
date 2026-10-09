// Screen-size rules for the web version. On a phone (and in the iPhone app) everything keeps the
// phone layout; in a wider browser window the screens spread out and center their content.

import { Platform, useWindowDimensions, type ViewStyle } from 'react-native';

/** Browser widths where the wider layouts start. */
const WIDE_MIN = 768; // tablets and narrow laptop windows
const DESKTOP_MIN = 1100; // full laptop and desktop windows

/** How wide content gets on big screens, so lines of text stay easy to read. */
export const maxContentWidth = {
  page: 1080, // Squad grid, Saved list
  reading: 720, // pep talk screen
  narrow: 560, // reaction and unlock screens, Swap dialog
};

export function useLayout() {
  const { width } = useWindowDimensions();
  const wide = Platform.OS === 'web' && width >= WIDE_MIN;
  const desktop = Platform.OS === 'web' && width >= DESKTOP_MIN;
  return {
    wide,
    squadColumns: desktop ? 4 : wide ? 3 : 2,
    savedColumns: wide ? 2 : 1,
  };
}

/** Centers a block at `maxWidth` on wide screens; no change on phones. */
export function centered(wide: boolean, maxWidth: number): ViewStyle {
  return wide ? { width: '100%', maxWidth, alignSelf: 'center' } : {};
}

/** Splits items into rows of `columns` for simple grids. */
export function toRows<T>(items: T[], columns: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += columns) rows.push(items.slice(i, i + columns));
  return rows;
}
