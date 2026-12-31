import { PresetsService } from './presets.service';
import { CreatePresetDto } from './dto/create-preset.dto';
import { UpdatePresetDto } from './dto/update-preset.dto';
export declare class PresetsController {
    private readonly presetsService;
    constructor(presetsService: PresetsService);
    create(createPresetDto: CreatePresetDto): Promise<{
        id: number;
        createdAt: Date;
        tujuan: string;
        lebar: number;
        tinggi: number;
        rasio: string;
        badge: string;
        isFavorite: boolean;
    }>;
    findAll(): Promise<{
        id: number;
        createdAt: Date;
        tujuan: string;
        lebar: number;
        tinggi: number;
        rasio: string;
        badge: string;
        isFavorite: boolean;
    }[]>;
    getStats(): Promise<{
        totalPreset: number;
        totalFavorit: number;
        presetPersegi: number;
    }>;
    findOne(id: number): Promise<{
        id: number;
        createdAt: Date;
        tujuan: string;
        lebar: number;
        tinggi: number;
        rasio: string;
        badge: string;
        isFavorite: boolean;
    }>;
    update(id: number, updatePresetDto: UpdatePresetDto): Promise<{
        id: number;
        createdAt: Date;
        tujuan: string;
        lebar: number;
        tinggi: number;
        rasio: string;
        badge: string;
        isFavorite: boolean;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: {
            id: number;
            createdAt: Date;
            tujuan: string;
            lebar: number;
            tinggi: number;
            rasio: string;
            badge: string;
            isFavorite: boolean;
        };
    }>;
}
