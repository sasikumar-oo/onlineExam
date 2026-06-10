import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Subscription, interval } from 'rxjs';

@Component({
    selector: 'app-Exam-timer',
    templateUrl: 'examtimer.html',
    imports: [CommonModule],
    standalone: true,
})

export class NameComponent implements OnInit, OnDestroy {
    @Input() inputTime: string = '0:00';
    @Output() timesUps: EventEmitter<any> = new EventEmitter(); // User input in "H:MM" format
    remainingTime: number = 0;
    private timerSubscription: Subscription | null = null;

    constructor() { }

    ngOnInit() {
        this.remainingTime = this.convertToSeconds(this.inputTime);

        this.startCountdown();
    }

    convertToSeconds(time: string): number {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 3600 + minutes * 60;
    }

    startCountdown() {
        this.timerSubscription = interval(1000).subscribe(() => {
            if (this.remainingTime > 0) {
                this.remainingTime--;
            } else {
                this.stopCountdown();
                this.timesUps.emit('timeover');
            }
        });
    }

    stopCountdown() {
        if (this.timerSubscription) {
            this.timerSubscription.unsubscribe();
        }
    }

    formatTime(): string {
        const hours = Math.floor(this.remainingTime / 3600);
        const minutes = Math.floor((this.remainingTime % 3600) / 60);
        const seconds = this.remainingTime % 60;
        return `${hours}:${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''
            }${seconds}`;
    }

    ngOnDestroy() {
        this.stopCountdown();
    }
}
