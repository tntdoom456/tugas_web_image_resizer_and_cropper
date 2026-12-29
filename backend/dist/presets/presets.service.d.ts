import { CreatePresetDto } from './dto/create-preset.dto';
import { UpdatePresetDto } from './dto/update-preset.dto';
import { Preset } from './entities/preset.entity';
export declare class PresetsService {
    private presets;
    create(createPresetDto: CreatePresetDto): Preset;
    findAll(): Preset[];
    findOne(id: number): Preset;
    update(id: number, updatePresetDto: UpdatePresetDto): Preset;
    remove(id: number): {
        message: string;
        data: Preset;
    };
}
