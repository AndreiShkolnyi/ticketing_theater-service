import { Injectable } from "@nestjs/common";
import { TheaterRepositoryPort } from "../../domain/ports/theater.repository.port";
import { RpcException } from "@nestjs/microservices";
import { RpcStatus } from "@choncinema/common";

@Injectable()
export class GetTheaterUseCase {
    public constructor (private readonly theaterRepository: TheaterRepositoryPort) {}

    public async execute(id: string) {
        const theater = await this.theaterRepository.findById(id)

        if(!theater) {
            throw new RpcException({
                code: RpcStatus.NOT_FOUND,
                message: 'Theater not found'
            })
        }

        return theater
    }
}