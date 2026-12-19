import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { EnglishStructure } from "src/database/schemas/english-structure.schema";

@Injectable()
export class EnglishStructuresRepository {
    constructor(@InjectModel(EnglishStructure.name) private readonly model: Model<EnglishStructure>) { }

    create(dto: any) {
        const create = {
            _id: new Types.ObjectId(),
            description: dto.description,
            structure: dto.structure,
            formula: dto.formula,
            createDate: new Date()
        }
        return this.model.create(create)
    }

    getAll() {
        return this.model.find()
    }
}