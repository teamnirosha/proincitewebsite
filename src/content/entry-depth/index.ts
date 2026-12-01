import { CAPABILITY_DEPTH } from "./capability";
import { INDIA_REGULATORY_DEPTH } from "./india-regulatory";
import { MATURITY_QUALITY_DEPTH } from "./maturity-quality";
import { PRIVACY_INTERNATIONAL_DEPTH } from "./privacy-international";
import { RISK_SUSTAINABILITY_DEPTH } from "./risk-sustainability";
import { SECTOR_DEPTH } from "./sector";
import { SECURITY_DEPTH } from "./security";
import type { EntryDepth } from "./types";

export type { EntryDepth } from "./types";

/** Depth for every entry that starts from a brief, keyed by catalogue slug. */
export const EXTENDED_DEPTH: Record<string, EntryDepth> = {
  ...SECURITY_DEPTH,
  ...PRIVACY_INTERNATIONAL_DEPTH,
  ...MATURITY_QUALITY_DEPTH,
  ...RISK_SUSTAINABILITY_DEPTH,
  ...SECTOR_DEPTH,
  ...INDIA_REGULATORY_DEPTH,
  ...CAPABILITY_DEPTH,
};
