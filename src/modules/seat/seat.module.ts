import { Module } from "@nestjs/common";
import { SeatGrpcController } from "./interfaces/grpc/seat.grpc.controller";
import { ListSeatsUseCase } from "./application/queries/list-seats.usecase";
import { GetSeatUseCase } from "./application/queries/get-seat.usecase";
import { SeatRepositoryPort } from "./domain/ports/seat.repository.port";
import { SeatPrismaRepository } from "./infrastructure/prisma/seat.prisma.repository";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { ConfigService } from "@nestjs/config";
import { PROTO_PATHS } from "@choncinema/contracts";
import { BookingPort } from "./domain/ports/booking.port";
import { BookingGrpcAdapter } from "./infrastructure/grpc/booking.grpc.adapter";
@Module({
    imports: [
        ClientsModule.registerAsync([
            {
                name: 'BOOKING_PACKAGE',
                useFactory: (configService: ConfigService) => ({
                    transport: Transport.GRPC,
                    options: {
                        package: 'booking.v1',
                        protoPath: PROTO_PATHS.BOOKING,
                        url: configService.getOrThrow('BOOKING_GRPC_URL')
                    }
                }),
                inject: [ConfigService]
            }
        ])
    ],
    controllers: [SeatGrpcController],
    providers: [
        {
            provide: SeatRepositoryPort,
            useClass: SeatPrismaRepository
        },
        {
            provide: BookingPort,
            useClass: BookingGrpcAdapter
        },
        ListSeatsUseCase,
        GetSeatUseCase,
    ]
})
export class SeatModule {

}