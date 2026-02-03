import { Device } from "./device";
import { DeviceState } from "./device-state";

export interface DeviceManager {
  register(device: Device): void;
  unregister(deviceId: string): void;

  getDevice(deviceId: string): Device | undefined;
  listDevices(): Device[];

  startDevice(deviceId: string): Promise<void>;
  stopDevice(deviceId: string): Promise<void>;

  getDeviceState(deviceId: string): DeviceState | undefined;
}
