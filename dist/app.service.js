"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
let AppService = class AppService {
    onApplicationBootstrap() {
        this.testSearch();
    }
    getHello() {
        return 'Hello World!';
    }
    testSearch(minimalDays = 1, maximumDays = 6) {
        const current = new Date();
        const startDate = new Date(current);
        const endDate = new Date(current.getTime() + 10 * 24 * 60 * 60 * 1000);
        const departDate = new Date(current.getTime() + minimalDays * 24 * 60 * 60 * 1000);
        const returnDate = new Date(current.getTime() + maximumDays * 24 * 60 * 60 * 1000);
        console.log(`Start Date: ${startDate}`);
        console.log(`End Date: ${endDate}`);
        console.log(`Depart Date: ${departDate}`);
        console.log(`Return Date: ${returnDate}`);
        console.log(startDate.getTime());
        console.log(endDate.getTime());
        const toMili = (days) => days * 24 * 60 * 60 * 1000;
        let count = 0;
        for (let i = 0; startDate.getTime() + (minimalDays + toMili(i)) <= endDate.getTime(); i++) {
            for (let j = 0; departDate.getTime() + (toMili(j + i)) <= (returnDate.getTime() + (toMili(i)) < endDate.getTime() ? returnDate.getTime() + (toMili(i)) : endDate.getTime()); j++) {
                console.log(`innerLoop: ${j + 1}`);
                count++;
            }
            console.log('---------');
        }
        console.log(count);
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)()
], AppService);
//# sourceMappingURL=app.service.js.map