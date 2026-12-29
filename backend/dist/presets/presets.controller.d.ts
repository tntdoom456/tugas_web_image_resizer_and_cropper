import { PresetsService } from './presets.service';
import { CreatePresetDto } from './dto/create-preset.dto';
import { UpdatePresetDto } from './dto/update-preset.dto';
export declare class PresetsController {
    private readonly presetsService;
    constructor(presetsService: PresetsService);
    create(createPresetDto: CreatePresetDto): import("./entities/preset.entity").Preset;
    findAll(): import("./entities/preset.entity").Preset[];
    findOne(id: number): import("./entities/preset.entity").Preset;
    update(id: number, updatePresetDto: UpdatePresetDto): import("./entities/preset.entity").Preset;
    remove(id: number): {
        message: string;
        data: import("./entities/preset.entity").Preset;
    };
}
