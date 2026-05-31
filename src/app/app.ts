import { Component, inject, signal } from '@angular/core';
import { TelemetryService } from './core/services/telemetry';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShiftLights } from './feature/dashboard/shift-lights/shift-lights';

@Component({
  selector: 'app-root',
  imports: [ShiftLights],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('parts-telemetry');
  private telemetryService = inject(TelemetryService);
  public telemetry = toSignal(this.telemetryService.telemetry$);
}
