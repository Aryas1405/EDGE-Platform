import { DeviceState } from "./device-state";
import { DeviceHealth } from "./device-health";

export enum DeviceEventType {
  STATE_CHANGED = "device.state.changed",
  HEALTH_CHANGED = "device.health.changed",
  ERROR = "device.error",
}

export interface DeviceStateChangedEvent {
  deviceId: string;
  previous: DeviceState;
  current: DeviceState;
  reason?: string;
}

export interface DeviceHealthChangedEvent {
  deviceId: string;
  previous: DeviceHealth;
  current: DeviceHealth;
  reason?: string;
}

export interface DeviceErrorEvent {
  deviceId: string;
  error: string;
  fatal: boolean;
}
