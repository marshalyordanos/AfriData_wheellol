import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiProperty, ApiTags } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { AttributionService } from './attribution.service';

export class InstallReportDto {
  @ApiProperty({
    example: 'utm_source=zomagebeya&utm_medium=referral&utm_campaign=TOKEN',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2048)
  referrer_url: string;

  @ApiProperty({ example: 1789600000, description: 'Unix time in seconds' })
  @IsInt()
  @Min(1)
  @Max(9_999_999_999) // seconds, not milliseconds
  install_begin_timestamp: number;
}

// Public on purpose: the app calls it on first launch, before anyone signs in.
@ApiTags('Attribution')
@Controller()
export class AttributionGatewayController {
  constructor(private readonly attribution: AttributionService) {}

  @Post(['attribution/install', 'user/attribution/install'])
  @HttpCode(200)
  reportInstall(@Body() dto: InstallReportDto) {
    this.attribution.acceptInstall(
      dto.referrer_url,
      dto.install_begin_timestamp,
    );
    return { success: true, message: 'Install report received' };
  }
}
