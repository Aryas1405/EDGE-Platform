import { BaseDevice } from "../../core/base-device";
import { DeviceState } from "../../core/device-state";

export class CameraDevice extends BaseDevice{

    constructor(id:string){
        super(id,"camera")
        
        this.capabilities = [
            {name: "stream"},
            {name: "record"},
        ]
        this.state = DeviceState.READY;
    }

    protected async onStart(): Promise<void> {
        
    }

    protected async onStop(): Promise<void> {
        
    }
}