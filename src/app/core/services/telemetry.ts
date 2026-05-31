import { afterNextRender, DestroyRef, inject, Injectable } from '@angular/core';
import { share, Subject } from 'rxjs';
import { TelemetryPacket } from '../interfaces/telemetry.interface';

@Injectable({
  providedIn: 'root',
})
export class TelemetryService {
  private telemetrySubject = new Subject<TelemetryPacket>();
  public telemetry$ = this.telemetrySubject.asObservable().pipe(share());
  private socket?: WebSocket;
  private destroyRef = inject(DestroyRef);

  public constructor() {
    afterNextRender(() => {
      this.connect();
    })

    this.destroyRef.onDestroy(() => {
      if (this.socket) {
        this.socket.close();
      } 
    });
  }

  private connect () {
    this.socket = new WebSocket('ws://localhost:8080');

    this.socket.onmessage = (event) => {
      const data: TelemetryPacket = JSON.parse(event.data);
      this.telemetrySubject.next(data);
    };

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    }
    this.socket.onclose = () => {
      console.warn('Connection closed');
    }
  }
}
