import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { PresetsService } from './presets.service';
import { CreatePresetDto } from './dto/create-preset.dto';
import { UpdatePresetDto } from './dto/update-preset.dto';

@Controller('presets')
export class PresetsController {
  constructor(private readonly presetsService: PresetsService) { }

  @Post()
  create(@Body() createPresetDto: CreatePresetDto) {
    return this.presetsService.create(createPresetDto);
  }

  @Get()
  findAll() {
    return this.presetsService.findAll();
  }

  @Get('stats')
  getStats() {
    return this.presetsService.getStats();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.presetsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePresetDto: UpdatePresetDto,
  ) {
    return this.presetsService.update(id, updatePresetDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.presetsService.remove(id);
  }
}