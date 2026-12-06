import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class UpdateThankedDto {
  @ApiProperty({ description: 'SMS de remerciement envoyé' })
  @IsBoolean()
  thanked: boolean;
}
