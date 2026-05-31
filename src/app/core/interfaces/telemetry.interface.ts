export interface TelemetryPacket {
  timestamp: number;
  car: {
    speed: number;
    rpm: number;
    gear: number;
    inputs: {
      throttle: number;
      brake: number;
    };
  };
  lapDetails: {
    currentLap: number;
    lapTimeCurrent: number;
    distancePercentage: number;
  };
  tires: {
    temperature: { fl: number; fr: number; rl: number; rr: number };
    wear: { fl: number; fr: number; rl: number; rr: number };
  };
}