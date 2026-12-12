import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { TASK_PRIORITIES, type TaskPriority } from '../entities/task.entity.js';

export class CreateTaskDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Judul task harus berupa teks' })
  @MinLength(1, { message: 'Judul task wajib diisi dan tidak boleh kosong' })
  @MaxLength(200, { message: 'Judul task maksimal terdiri dari 200 karakter' })
  title: string;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Deskripsi harus berupa teks' })
  @MaxLength(2000, { message: 'Deskripsi maksimal terdiri dari 2000 karakter' })
  description?: string;

  @IsOptional()
  @IsDateString(
    {},
    { message: 'Tanggal jatuh tempo (dueDate) harus berformat ISO 8601' },
  )
  dueDate?: string;

  @IsOptional()
  @IsIn(TASK_PRIORITIES, {
    message: `Prioritas harus bernilai salah satu dari: ${TASK_PRIORITIES.join(', ')}`,
  })
  priority?: TaskPriority;
}
