
export type EventType =
  | "HARSH_BRAKE"
  | "HARSH_ACCELERATION"
  | "SHARP_TURN"
  | "PHONE_USAGE"
  | "DEVICE_MOVEMENT";

export interface DriveEvent {
  id: string;
  type: EventType;
  timestamp: number;
  penalty: number;
}

export interface DriveSession {
  startTime: number;
  endTime?: number;
  score: number;
  events: DriveEvent[];
}
