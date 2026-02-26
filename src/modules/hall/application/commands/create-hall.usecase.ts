import { Injectable } from "@nestjs/common";
import { HallRepositoryPort, RowLayout } from "../../domain/ports/hall.repository.port";
import { PrismaService } from "@/infra/prisma/prisma.service";

@Injectable()
export class CreateHallUserCase {
    public constructor(private readonly hallRepository: HallRepositoryPort, private readonly prismaService: PrismaService) {}

    public async execute(data: { name: string, theaterId: string, layout: RowLayout[] }) {
        const { name, theaterId, layout } = data
        return this.prismaService.$transaction(async () => {
            const hall = await this.hallRepository.create(name, theaterId, layout)

            await this.hallRepository.createSeats({ hallId: hall.id, layout})

            return hall
        })
    }
}