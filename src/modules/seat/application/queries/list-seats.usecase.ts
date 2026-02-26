import { Injectable } from "@nestjs/common";
import { SeatRepositoryPort } from "../../domain/ports/seat.repository.port";
import { SeatEntity } from "../../domain/entities/seat.entity";
import { BookingPort } from "../../domain/ports/booking.port";

@Injectable()
export class ListSeatsUseCase {
    public constructor(private readonly seatRepository: SeatRepositoryPort, private readonly booking: BookingPort) {}

    public async execute(hallId: string, screeningId: string) {
        const seats = await this.seatRepository.findByHall(hallId, screeningId);

        const reserved = await this.booking.listReservedSeats(hallId, screeningId);

        return seats.map(seat => ({
            ...seat,
            status: reserved.includes(seat.id) ? 'reserved' : 'available'
        }))
    }
}