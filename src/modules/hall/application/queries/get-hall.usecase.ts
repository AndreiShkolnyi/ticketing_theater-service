import { Injectable } from "@nestjs/common";
import { HallRepositoryPort } from "../../domain/ports/hall.repository.port";
import { RpcException } from "@nestjs/microservices";
import { RpcStatus } from "@choncinema/common";

@Injectable()
export class GetHallUseCase {
    public constructor (private readonly hallRepository: HallRepositoryPort) {}

    public async execute(id: string) {
        const hall = await this.hallRepository.findById(id)

        if(!hall) {
            throw new RpcException({
                code: RpcStatus.NOT_FOUND,
                message: 'Hall not found'
            })
        }

        return hall
    }
}