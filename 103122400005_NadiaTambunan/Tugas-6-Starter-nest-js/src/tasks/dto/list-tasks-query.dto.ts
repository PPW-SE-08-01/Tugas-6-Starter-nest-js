import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { TASK_PRIORITIES, type TaskPriority } from '../entities/task.entity.js';

export class ListTasksQueryDto {
  @IsOptional()
  @IsIn(TASK_PRIORITIES, {
    message: `Filter priority harus salah satu dari: ${TASK_PRIORITIES.join(', ')}`,
  })
  priority?: TaskPriority;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  @IsBoolean({ message: 'Filter done harus bernilai true atau false' })
  done?: boolean;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'Kata kunci pencarian harus berupa teks' })
  @MaxLength(100, { message: 'Kata kunci pencarian maksimal 100 karakter' })
  search?: string;
}
