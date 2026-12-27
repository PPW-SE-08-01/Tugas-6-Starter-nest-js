import {
  IsBoolean,
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import type { TaskPriority } from '../entities/task.entity.js';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'title tidak boleh kosong' })
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsOptional()
  @IsIn(['low', 'medium', 'high'])
  priority?: TaskPriority;

  @IsOptional()
  @IsBoolean()
  done?: boolean;
}
