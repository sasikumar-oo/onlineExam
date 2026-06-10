import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ValidationService {

  constructor() { }
  public _numberWithDecimal(event: any) {
    const pattern = /^[0-9.]*$/;
    let inputChar = String.fromCharCode(event.charCode);

    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else {
        event.preventDefault();
      }
    }
  }
  public _percentageNumber(event: any) {
    const pattern = /^[0-9.%]*$/;
    let inputChar = String.fromCharCode(event.charCode);

    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else {
        event.preventDefault();
      }
    }
  }

  public _onlyNumbers(event: any) {
    const pattern = /^[0-9]*$/;
    let inputChar = String.fromCharCode(event.charCode);
    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else {
        event.preventDefault();
      }
    }
  }

  public _TimeFormate(event: any) {
    const pattern = /^[0-9:]*$/;
    let inputChar = String.fromCharCode(event.charCode);
    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else {
        event.preventDefault();
      }
    }
  }

  public _DateFormate(event: any) {
    const pattern = /^[0-9/]*$/;
    let inputChar = String.fromCharCode(event.charCode);
    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else {
        event.preventDefault();
      }
    }
  }

  public _restrictCharacters(event: any) {
    const pattern = /^[A-Za-z ]*$/;
    let inputChar = String.fromCharCode(event.charCode);

    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else event.preventDefault();
    }
  }

  AlphaNumeric(event: any) {
    var alphaNum = String.fromCharCode(event.keyCode);
    // Allow numbers, alpahbets
    if (/[a-zA-Z0-9]/.test(alphaNum)) {
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }
  AlphaNumericWithSpace(event: any) {
    var alphaNum = String.fromCharCode(event.keyCode);
    // Allow numbers, alpahbets
    if (/[a-zA-Z0-9 ]/.test(alphaNum)) {
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }

  public _alphaNumericCharacters(event: any) {
    const pattern = /^[A-Za-z0-9 ]*$/;
    let inputChar = String.fromCharCode(event.charCode);

    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else event.preventDefault();
    }
  }

  public _restrictspecialchar(event: any) {
    const pattern = /^[a-zA-Z0-9,./_ !&+$-@]/;
    let inputChar = String.fromCharCode(event.charCode);

    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else event.preventDefault();
    }
  }

  public _restrictspecialcharwithspace(event: any) {
    const pattern = /^[a-zA-Z0-9,./_!&+$-@]/;
    let inputChar = String.fromCharCode(event.charCode);

    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      if (event.keyCode == 8 || event.keyCode == 9) {
      } else event.preventDefault();
    }
  }

  convertToDateObject(dateStr: string): Date {
    const dateTimeRegex = /(\d{2})-(\d{2})-(\d{4}) (\d{2}):(\d{2}):(\d{2}) (AM|PM)/;
    const match = dateStr.match(dateTimeRegex);

    if (!match) return new Date(NaN); // Invalid Date if format doesn't match

    let [_, day, month, year, hours, minutes, seconds, meridian] = match;
    let hour = parseInt(hours, 10);

    // Convert 12-hour format to 24-hour format
    if (meridian === "PM" && hour !== 12) {
      hour += 12;
    } else if (meridian === "AM" && hour === 12) {
      hour = 0;
    }

    return new Date(Number(year), Number(month) - 1, Number(day), hour, Number(minutes), Number(seconds));
  }
  parseCustomDate(dateStr: string): any {
    if (dateStr) {
      return;
    }
    const parts = dateStr.split(' '); // Split date and time
    const dateParts = parts[0].split('-').map(Number); // Split dd-MM-yyyy
    const timeParts = parts[1].split(':').map(Number); // Split hh:mm:ss
    const ampm = parts[2]; // AM/PM

    let hours = timeParts[0];
    if (ampm === 'PM' && hours !== 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;

    return new Date(dateParts[2], dateParts[1] - 1, dateParts[0], hours, timeParts[1], timeParts[2]);
  }
}
