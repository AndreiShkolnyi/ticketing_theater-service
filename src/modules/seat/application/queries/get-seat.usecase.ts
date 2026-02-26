import { Injectable } from "@nestjs/common";
import { SeatRepositoryPort } from "../../domain/ports/seat.repository.port";
import { RpcException } from "@nestjs/microservices";
import { RpcStatus } from "@choncinema/common";

@Injectable()
export class GetSeatUseCase {
    public constructor(private readonly seatRepository: SeatRepositoryPort) {}

    public async execute(id: string) {
        const seat = await this.seatRepository.findById(id);

        if(!seat) {
            throw new RpcException({
                code: RpcStatus.NOT_FOUND,
                message: 'Seat not found'
            })
        }

        return {
            ...seat,
            status: 'available'
        }
    }
}