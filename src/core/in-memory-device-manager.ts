import { Device } from "./device";
import { DeviceManager } from "./device-manager";
import { DeviceState } from "./device-state";

export class InMemoryDeviceManager implements DeviceManager {
    private devices = new Map<string, Device>();
    
    register(device: Device): void {
        if(this.devices.has(device.id)){
            throw new Error(`Devicce with id ${device.id} already exist`)
        }
        this.devices.set(device.id,device);
    }

    unregister(deviceId: string): void {
        if(!this.devices.has(deviceId)){
            throw new Error(`Device with id ${deviceId} not found`)
        }
        this.devices.delete(deviceId);
    }

    getDevice(deviceId: string): Device | undefined {
        return this.devices.get(deviceId);
    }

    listDevices(): Device[] {
        return Array.from(this.devices.values());
    }

    async startDevice(deviceId: string): Promise<void> {
        const device = this.getDevice(deviceId);
        if (!device){
            throw new Error(`Device with id ${deviceId} not found`);
        }
        await device.start();
    }

    async stopDevice(deviceId: string): Promise<void> {
        const device = this.getDevice(deviceId);
        if (!device){
            throw new Error(`Device with id ${deviceId} not found`);
        }
        await device.stop();
    }

    getDeviceState(deviceId: string): DeviceState | undefined {
        const device = this.getDevice(deviceId);
        if (!device){
            throw new Error(`Device with id ${deviceId} not found`);
        }
        return device.getState();
    }
}