import { Injectable } from "@nestjs/common";
import { SeatRepositoryPort } from "../../domain/ports/seat.repository.port";
import { SeatEntity } from "../../domain/entities/seat.entity";
import { PrismaService } from "@/infra/prisma/prisma.service";

@Injectable()
export class SeatPrismaRepository implements SeatRepositoryPort {
    public constructor(private readonly prismaService: PrismaService) {}

    public async findByHall(hallId: string, screeningId: string): Promise<SeatEntity[]> {
        const seats = await this.prismaService.seat.findMany({
            where: {
                hallId,
            },
            orderBy: [
                {
                    row: 'asc'
                },
                {
                    number: 'asc'
                }
            ]
        });

        return seats.map((s => new SeatEntity(
            s.id,
            s.row,
            s.number,
            s.price,
            s.type,
            s.hallId,
        )))
    }

    public async findById(id: string): Promise<SeatEntity | null> {
        const seat = await this.prismaService.seat.findUnique({
            where: {
                id
            }
        })

        return seat ? new SeatEntity(
            seat.id,
            seat.row,
            seat.number,
            seat.price,
            seat.type,
            seat.hallId,
        ) : null
    }
}