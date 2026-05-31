import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-shift-lights',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shift-lights.html',
  styleUrl: './shift-lights.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ShiftLights {
  public rpm = input<number>(0);
  public gear = input<number>(1);

  public rpmPercentage = computed(() => {
    const currentRpm = this.rpm();
    const maxRpm = 8500;
    return Math.min((currentRpm / maxRpm) * 100, 100);
  });
}
