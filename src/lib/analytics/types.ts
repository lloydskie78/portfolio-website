export type EventType = 'pageview' | 'resume_download' | 'project_click' | 'contact_click';

export interface EventRow {
  createdAt: Date;
  type: EventType;
  label: string | null;
  path: string;
  referrerHost: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  country: string | null;
  region: string | null;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
  device: string;
  browser: string | null;
  os: string | null;
  visitorHash: string;
}

export type NewEvent = Omit<EventRow, 'createdAt'>;

export const SESSION_COOKIE = 'an_session';
export const OWNER_COOKIE = 'an_owner';
