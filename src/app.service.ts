import { Injectable, OnApplicationBootstrap } from '@nestjs/common';

@Injectable()
export class AppService implements OnApplicationBootstrap {
  onApplicationBootstrap() {
    this.testSearch()
  }

  getHello(): string {
    return 'Hello World!';
  }

  testSearch(minimalDays = 1, maximumDays = 6) {
    // Setup a date
    const current = new Date()

    const startDate = new Date(current)
    const endDate = new Date(current.getTime() + 10 * 24 * 60 * 60 * 1000);


      // Setup
      const departDate = new Date(current.getTime() + minimalDays * 24 * 60 * 60 * 1000);
      const returnDate = new Date(current.getTime() + maximumDays * 24 * 60 * 60 * 1000);


    // Actual holiday start and end date
    

    // Calculation

    // 
    console.log(`Start Date: ${startDate}`)
    console.log(`End Date: ${endDate}`)
    console.log(`Depart Date: ${departDate}`)
    console.log(`Return Date: ${returnDate}`)

    console.log(startDate.getTime())
    console.log(endDate.getTime())

    const toMili = (days: number ) => days * 24 * 60 * 60 * 1000
    let count = 0

    for (let i = 0;  startDate.getTime() +  (minimalDays + toMili(i)) <= endDate.getTime(); i++) {

      for (let j = 0; departDate.getTime() + (toMili(j + i)) <= (returnDate.getTime() + (toMili(i)) < endDate.getTime() ? returnDate.getTime() + (toMili(i)) : endDate.getTime()); j++ ) {

        console.log(`innerLoop: ${j+1}`)
        count++
      }
      console.log('---------')
    }

    console.log(count)
  }
}
