import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class RefreshTokenDto {
  @ApiProperty({ description: 'The refresh token issued at login' })
  @IsString()
  refreshToken!: string;

  @ApiPropertyOptional({
    description:
      'Optional user id; when provided it must match the refresh token subject',
  })
  @IsOptional()
  @IsInt()
  userId?: number;
}
