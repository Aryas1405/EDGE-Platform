import { DeviceState } from "./device-state";
import { DeviceHealth } from "./device-health";
import { DeviceCapability } from "./device-capability";

export interface Device {
  readonly id: string;
  readonly type: string;

  getState(): DeviceState;
  getHealth(): DeviceHealth;
  getCapabilities(): DeviceCapability[];

  start(): Promise<void>;
  stop(): Promise<void>;
}
