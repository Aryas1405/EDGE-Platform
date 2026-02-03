import { logger } from "./infra/logger";
import { eventBus } from "./core/event-bus";
import { FakeDevice } from "./devices/fake-device";
import { InMemoryDeviceManager } from "./core/in-memory-device-manager";
const deviceManager = new InMemoryDeviceManager();

function bootstrap() {
  logger.info("Edge platform starting...");
  const device = new FakeDevice('fake-1')
  deviceManager.register(device);

  deviceManager.startDevice("fake-1").then(() => {
    logger.info(
      { state: deviceManager.getDeviceState("fake-1") },
      "Fake device started"
    );
  });

  eventBus.emitEvent({
    type: "system.started",
    source: "core",
    timestamp: Date.now(),
  });
}

function shutdown(signal: string) {
  logger.info({ signal }, "Shutdown signal received");

  eventBus.emitEvent({
    type: "system.shutdown",
    source: "core",
    timestamp: Date.now(),
    payload: { signal },
  });

  setTimeout(() => {
    process.exit(0);
  }, 100);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

bootstrap();
