import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'ddIndex'
})
export class DdIndexPipe implements PipeTransform {
    transform(ID: string, items: { ID: string; Value: string }[]): string {
        const foundItem = items.find(item => item.ID === ID);
        return foundItem ? foundItem.Value : 'Not Found';
    }
}
