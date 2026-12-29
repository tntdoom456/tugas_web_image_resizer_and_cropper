"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePresetDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_preset_dto_1 = require("./create-preset.dto");
class UpdatePresetDto extends (0, mapped_types_1.PartialType)(create_preset_dto_1.CreatePresetDto) {
}
exports.UpdatePresetDto = UpdatePresetDto;
//# sourceMappingURL=update-preset.dto.js.map