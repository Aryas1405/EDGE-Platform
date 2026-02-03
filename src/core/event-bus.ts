import EventEmitter from "node:events";
import { logger } from '../infra/logger';

export interface CoreEvent<T = unknown>{
    type: string;
    source: string
    timestamp: number;
    payload?: T;
}

class CodeEventBus extends EventEmitter{
  emitEvent<T>(event: CoreEvent<T>): void {
    logger.debug(
      { eventType: event.type, source: event.source },
      "Event emitted"
    );

    this.emit(event.type, event);
  }
}
export const eventBus = new CodeEventBus()