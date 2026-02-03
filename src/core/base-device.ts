import { Device } from "./device";
import { DeviceState } from "./device-state";
import { DeviceHealth } from "./device-health";
import { DeviceCapability } from "./device-capability";

export abstract class BaseDevice implements Device {
  public readonly id: string;
  public readonly type: string;

  protected state: DeviceState = DeviceState.INIT;
  protected health: DeviceHealth = DeviceHealth.OK;

  protected capabilities: DeviceCapability[] = [];

  protected constructor(id: string, type: string) {
    this.id = id;
    this.type = type;
  }

  getState(): DeviceState {
    return this.state;
  }

  getHealth(): DeviceHealth {
    return this.health;
  }

  getCapabilities(): DeviceCapability[] {
    return [...this.capabilities];
  }

  async start(): Promise<void> {
    if (this.state !== DeviceState.READY) {
      throw new Error(
        `Cannot start device ${this.id} from state ${this.state}`
      );
    }

    await this.onStart();
    this.state = DeviceState.RUNNING;
  }

  async stop(): Promise<void> {
    if (
      this.state !== DeviceState.RUNNING &&
      this.state !== DeviceState.DEGRADED &&
      this.state !== DeviceState.ERROR
    ) {
      throw new Error(
        `Cannot stop device ${this.id} from state ${this.state}`
      );
    }

    await this.onStop();
    this.state = DeviceState.STOPPED;
  }

  protected abstract onStart(): Promise<void>;
  protected abstract onStop(): Promise<void>;
}
