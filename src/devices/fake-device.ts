import { BaseDevice } from "../core/base-device";
import { DeviceState } from "../core/device-state";

export class FakeDevice extends BaseDevice {
    constructor(id: string){
        super(id, 'fake');
        this.state = DeviceState.READY;
    }

    protected async onStart(): Promise<void> {
         //no op
    }
    
    protected async onStop(): Promise<void> {
        //no op
    }
}