import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreatePresetDto {
  @IsString({ message: 'Tujuan penggunaan harus berupa teks' })
  @MinLength(3, { message: 'Tujuan penggunaan minimal 3 karakter' })
  tujuan: string;

  @IsInt({ message: 'Lebar harus berupa bilangan bulat' })
  @Min(0, { message: 'Lebar tidak boleh negatif' })
  lebar: number;

  @IsInt({ message: 'Tinggi harus berupa bilangan bulat' })
  @Min(0, { message: 'Tinggi tidak boleh negatif' })
  tinggi: number;

  @IsString({ message: 'Rasio aspek harus berupa teks' })
  @MinLength(3, { message: 'Rasio aspek minimal 3 karakter (misal 16:9)' })
  rasio: string;

  @IsOptional()
  @IsIn(
    [
      'bg-primary',
      'bg-secondary',
      'bg-success',
      'bg-danger',
      'bg-warning text-dark',
      'bg-info text-dark',
      'bg-dark',
    ],
    { message: 'Pilihan warna badge Bootstrap tidak valid' },
  )
  badge?: string;

  @IsOptional()
  @IsBoolean({ message: 'Status favorit harus bernilai true atau false' })
  isFavorite?: boolean;
}
