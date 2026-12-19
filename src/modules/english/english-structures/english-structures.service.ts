import { Injectable } from '@nestjs/common';
import { EnglishStructuresRepository } from './english-structures.repository';
import { AuthService } from '../../../modules/auth/auth.service';

@Injectable()
export class EnglishStructuresService {

    constructor(
        private readonly repository: EnglishStructuresRepository,
        private readonly authService: AuthService
        
    ) {}

    async findAll(): Promise<any> {

        const raw = await this.repository.getAll();

        return {
            list: raw.map(e => ({
                _id: e._id.toString(),
                structure: e.structure,
                description: e.description,
                formula: e.formula
            }))
        }
    }

        async create(dto: any) {
            const newStructure = await this.repository.create(dto);
            return newStructure
        }

      async getUserId(req) {
        const cookie = req.cookies['access_token'];
        const { user } = await this.authService.verifyToken(cookie);
        return user._id
    }
}
