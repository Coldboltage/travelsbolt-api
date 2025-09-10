import { OnApplicationBootstrap } from '@nestjs/common';
export declare class AppService implements OnApplicationBootstrap {
    onApplicationBootstrap(): void;
    getHello(): string;
    testSearch(minimalDays?: number, maximumDays?: number): void;
}
