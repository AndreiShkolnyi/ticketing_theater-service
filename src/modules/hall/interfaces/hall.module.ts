import { Module } from "@nestjs/common";
import { HallRepositoryPort } from "../domain/ports/hall.repository.port";
import { HallPrismaRepository } from "../infrastructure/prisma/hall.prisma.repository";
import { HallGrpcController } from "./grpc/hall.grps.controller";
import { ListHallsUseCase } from "../application/queries/list-halls.usecase";
import { GetHallUseCase } from "../application/queries/get-hall.usecase";
import { CreateHallUserCase } from "../application/commands/create-hall.usecase";
@Module({
    controllers: [HallGrpcController],
    providers: [
        {
            provide: HallRepositoryPort,
            useClass: HallPrismaRepository
        },
        ListHallsUseCase,
        GetHallUseCase,
        CreateHallUserCase
    ]
})
export class HallModule {

}