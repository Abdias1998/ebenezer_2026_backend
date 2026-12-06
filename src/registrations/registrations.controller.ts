import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { PERMISSIONS } from 'src/common/constants/permissions.constant';
import { Permissions } from 'src/common/decorators/permissions.decorator';
import { Public } from 'src/common/decorators/public.decorator';
import { PermissionsGuard } from 'src/common/guards/permissions.guard';
import { AdminRattrapageDto } from './dto/admin-rattrapage.dto';
import { CreateRegistrationDto } from './dto/create-registration.dto';
import { PublicRegisterDto } from './dto/public-register.dto';
import { QueryRegistrationsDto } from './dto/query-registrations.dto';
import { UpdateRegistrationStatusDto } from './dto/update-registration-status.dto';
import { UpdateThankedDto } from './dto/update-thanked.dto';
import { RegistrationsService } from './registrations.service';

@ApiTags('registrations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('registrations')
export class RegistrationsController {
  constructor(private readonly registrationsService: RegistrationsService) {}

  @Public()
  @Post('public')
  createPublic(@Body() dto: PublicRegisterDto) {
    return this.registrationsService.createPublic(dto);
  }

  @Post('rattrapage')
  @Permissions(PERMISSIONS.REGISTRATIONS.CREATE)
  createFromPayment(@Body() dto: AdminRattrapageDto) {
    return this.registrationsService.createFromPayment(dto);
  }

  @Post()
  @Permissions(PERMISSIONS.REGISTRATIONS.CREATE)
  create(@Body() dto: CreateRegistrationDto) {
    return this.registrationsService.create(dto);
  }

  @Get()
  @Permissions(PERMISSIONS.REGISTRATIONS.READ)
  findAll(@Query() query: QueryRegistrationsDto) {
    return this.registrationsService.findAll(query);
  }

  @Get('stats')
  @Permissions(PERMISSIONS.REGISTRATIONS.READ)
  getStats(@Query() query: QueryRegistrationsDto) {
    return this.registrationsService.getStats(query);
  }

  @Get('export')
  @Header('Content-Type', 'application/pdf')
  @Header('Content-Disposition', 'attachment; filename="inscrits.pdf"')
  @Permissions(PERMISSIONS.REGISTRATIONS.READ)
  async exportPdf(
    @Query() query: QueryRegistrationsDto,
    @Res() res: Response,
  ) {
    const buffer = await this.registrationsService.exportPdf(query);
    res.send(buffer);
  }

  @Get(':id')
  @Permissions(PERMISSIONS.REGISTRATIONS.READ)
  findOne(@Param('id') id: string) {
    return this.registrationsService.findById(id);
  }

  @Get(':id/qrcode')
  @Permissions(PERMISSIONS.REGISTRATIONS.READ)
  getQrCode(@Param('id') id: string) {
    return this.registrationsService.getQrCode(id);
  }

  @Patch(':id/status')
  @Permissions(PERMISSIONS.REGISTRATIONS.UPDATE)
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateRegistrationStatusDto,
  ) {
    return this.registrationsService.updateStatus(id, dto);
  }

  @Patch(':id/thanked')
  @Permissions(PERMISSIONS.REGISTRATIONS.UPDATE)
  setThanked(@Param('id') id: string, @Body() dto: UpdateThankedDto) {
    return this.registrationsService.setThanked(id, dto.thanked);
  }

  @Delete(':id')
  @Permissions(PERMISSIONS.REGISTRATIONS.DELETE)
  remove(@Param('id') id: string) {
    return this.registrationsService.remove(id);
  }
}
