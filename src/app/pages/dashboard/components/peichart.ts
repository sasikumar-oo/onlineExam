import { ChangeDetectorRef, Component, effect, inject, Input, OnChanges, OnInit, PLATFORM_ID, SimpleChanges } from '@angular/core';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'chart-pie-demo',
  template: `

<div class="card flex justify-center">
    <div class="w-1/2">
       <div class="font-semibold text-xl mb-4">Latest Result</div>
     <p-chart type="pie" [data]="data"  class="w-full md:w-[30rem]" />
    </div>
</div>
    `,
  standalone: true,
  imports: [ChartModule]
})
export class ChartPieDemo implements OnInit, OnChanges {
  data: any;
  @Input() examData: any[] = [];
  options: any;

  platformId = inject(PLATFORM_ID);



  constructor(private cd: ChangeDetectorRef) { }
  ngOnChanges(changes: SimpleChanges): void {
    if (this.examData.length > 0) {
      this.initChart();

    }
  }

  themeEffect = effect(() => {

  });

  ngOnInit() {
  }

  initChart() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--text-color');
    let percentages: number[] = [];
    console.log("examData", this.examData)
    this.examData?.forEach(ele => {
      percentages.push((parseFloat(ele.ResultMark) / parseFloat(ele.ExamMark)) * 100);
      percentages.push(100 - ((parseFloat(ele.ResultMark) / parseFloat(ele.ExamMark)) * 100))
    })
    console.log("percentages", percentages)
    this.data = {
      labels: ['Pass', 'Wrong'],

      datasets: [
        {
          data: percentages,
          backgroundColor: [documentStyle.getPropertyValue('--p-green-500'), documentStyle.getPropertyValue('--p-red-500'), documentStyle.getPropertyValue('--p-gray-500')],
          hoverBackgroundColor: [documentStyle.getPropertyValue('--p-green-400'), documentStyle.getPropertyValue('--p-red-400'), documentStyle.getPropertyValue('--p-gray-400')]
        }
      ]
    };

    /*  this.options = {
       plugins: {
         legend: {
           labels: {
             usePointStyle: true,
             color: textColor
           }
         }
       }
     }; */
    this.cd.markForCheck()

  }
}
