import { Controller } from "@nestjs/common";
import { ListSeatsUseCase } from "../../application/queries/list-seats.usecase";
import { GetSeatUseCase } from "../../application/queries/get-seat.usecase";
import { GrpcMethod } from "@nestjs/microservices";
import type { GetSeatRequest, GetSeatResponse, ListSeatsRequest, ListSeatsResponse } from '@choncinema/contracts/gen/ts/seat'

@Controller()
export class SeatGrpcController {
    public constructor (
        private readonly listUC: ListSeatsUseCase,
        private readonly getUC: GetSeatUseCase,
    ) {}

    @GrpcMethod('SeatService', 'ListSeatsByHall')
    public async list(data: ListSeatsRequest): Promise<ListSeatsResponse> {
        const seats = await this.listUC.execute(data.hallId, data.screeningId);
        return {
            seats
        }
    }

    @GrpcMethod('SeatService', 'GetSeat')
    public async getSeatById(data: GetSeatRequest): Promise<GetSeatResponse | null> {
        const seat = await this.getUC.execute(data.id);
        return {
            seat
        }
    }
}