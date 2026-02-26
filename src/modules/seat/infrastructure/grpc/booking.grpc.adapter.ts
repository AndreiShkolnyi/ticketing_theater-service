import type { ClientGrpc } from "@nestjs/microservices";

import { BookingServiceClient } from '@choncinema/contracts/gen/ts/booking'
import { BookingPort } from "../../domain/ports/booking.port";
import { Inject, Injectable, OnModuleInit } from "@nestjs/common";
import { lastValueFrom } from "rxjs";

@Injectable()
export class BookingGrpcAdapter implements BookingPort, OnModuleInit {
    private service: BookingServiceClient

    public constructor(
        @Inject('BOOKING_PACKAGE') private readonly client: ClientGrpc
    ) {}

    public onModuleInit() {
        this.service = this.client.getService<BookingServiceClient>('BookingService')
    }

    public async listReservedSeats(hallId: string, screeningId: string): Promise<string[]> {
        const res = await lastValueFrom(this.service.listReservedSeats({ hallId, screeningId }))

        return res?.reservedSeatIds ?? []
    }


}