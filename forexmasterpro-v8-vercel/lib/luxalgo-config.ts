// ============================================================================
// FOUNDER INPUT REQUIRED — DO NOT PUBLISH SPECIFIC SETTINGS UNTIL NEAL CONFIRMS
// ============================================================================
//
// Neal genuinely uses TradingView with the LuxAlgo Sessions indicator to draw
// the Sydney session range on his EUR/USD charts. However, his exact indicator
// settings — the precise session definition, chart timezone handling and any
// display options he has chosen — have NOT been confirmed yet.
//
// Until Neal supplies and approves them:
// - Every field below stays null / "To be confirmed by Neal".
// - Pages must teach the general method only (how to find and add the
//   indicator, how to identify the session high and low, how timezone and
//   daylight-saving changes affect session displays).
// - No specific Sydney session clock times may be stated as Neal's settings,
//   anywhere on the site.
// - Do not fill these fields in from guesswork, screenshots of other people's
//   charts, or defaults found online.
//
// When Neal confirms his settings, fill in the fields below, update
// `confirmedOn`, and only then reference the values in page copy.
// ============================================================================

export type LuxAlgoSettings = {
  /** Exact indicator name as it appears in TradingView's Indicators menu. */
  indicatorName: string | null;
  /** Session label Neal uses for the Sydney range, if he has set one. */
  sessionLabel: string | null;
  /** Chart timezone Neal keeps his TradingView chart set to. */
  timezone: string | null;
  /** Any other display/configuration notes Neal wants published. */
  notes: string;
  /** ISO date (YYYY-MM-DD) Neal confirmed these settings, or null. */
  confirmedOn: string | null;
};

export const LUXALGO_SETTINGS: LuxAlgoSettings = {
  indicatorName: null, // To be confirmed by Neal
  sessionLabel: null, // To be confirmed by Neal
  timezone: null, // To be confirmed by Neal
  notes: 'To be confirmed by Neal',
  confirmedOn: null,
};

/** True only once Neal has confirmed his settings for publication. */
export const luxAlgoSettingsConfirmed = LUXALGO_SETTINGS.confirmedOn !== null;
