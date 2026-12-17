import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  Query,
  Req,
  UseInterceptors,
  UploadedFiles,
  Res,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { PATTERNS } from '../contracts';
import {
  AddCarInsuranceDto,
  CarDateDto,
  CarDto,
  CarSearchFilter,
  UpdateCarInsuranceDto,
} from '../operations/car/car.entity';
import multer from 'multer';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ListQueryDto } from '../common/query/query.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { uploadToSpaces } from '../config/cloudinary/upload';

@ApiTags('Cars')
@ApiBearerAuth('access-token')
@Controller('cars')
export class CarGatewayController {
  constructor(
    @Inject('USER_SERVICE') private readonly carClient: ClientProxy,
  ) {}

  @Post('insurance')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'documentFile', maxCount: 1 }], {
      storage: multer.memoryStorage(),
    }),
  )
  async addInsurance(
    @Req() req,
    @UploadedFiles() files: { documentFile?: Express.Multer.File[] },
    @Body() dto: AddCarInsuranceDto,
  ) {
    dto.documentFile = files?.documentFile?.[0];

    const authHeader = req.headers['authorization'] || null;
    return this.carClient.send(PATTERNS.CAR_INSURANCE_ADD, {
      headers: { authorization: authHeader },
      data: dto,
    });
  }

  @Patch('insurance/:id')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'documentFile', maxCount: 1 }], {
      storage: multer.memoryStorage(),
    }),
  )
  async updateInsurance(
    @Req() req,
    @Param('id') id: string,
    @UploadedFiles() files: { documentFile?: Express.Multer.File[] },
    @Body() dto: UpdateCarInsuranceDto,
  ) {
    dto.documentFile = files?.documentFile?.[0];

    const authHeader = req.headers['authorization'] || null;
    return this.carClient.send(PATTERNS.CAR_INSURANCE_UPDATE, {
      headers: { authorization: authHeader },
      id,
      data: dto,
    });
  }

  @Delete('insurance/:id')
  async deleteInsurance(@Req() req, @Param('id') id: string) {
    const authHeader = req.headers['authorization'] || null;
    return this.carClient.send(PATTERNS.CAR_INSURANCE_DELETE, {
      headers: { authorization: authHeader },
      id,
    });
  }

  @Get('insurance/:carId')
  async getByCar(@Req() req, @Param('carId') carId: string) {
    const authHeader = req.headers['authorization'] || null;
    return this.carClient.send(PATTERNS.CAR_INSURANCE_GET_BY_CAR, {
      headers: { authorization: authHeader },
      carId,
    });
  }

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'photos', maxCount: 20 }, // was 10 — 15 guide photos + extras
        { name: 'technicalInspectionCertificate', maxCount: 1 },
        { name: 'gpsInstallationReceipt', maxCount: 1 },
        { name: 'documentFiles', maxCount: 7 }, // was 6 — added licence back // Libre, insurance… (image or PDF)
      ],
      { storage: multer.memoryStorage() }, // file stays in memory
    ),
  )
  async createCar(
    @Req() req,
    @UploadedFiles()
    files: {
      photos?: Express.Multer.File[];
      technicalInspectionCertificate?: Express.Multer.File[];
      gpsInstallationReceipt?: Express.Multer.File[];
      documentFiles?: Express.Multer.File[];
    },

    @Body() dto: CarDto,
  ) {
    const authHeader = req.headers['authorization'] || null;
    let uploadedFiles: string[] = [];
    let uploadedFiles2: any = {};

    let photos: any[] = [];
    let technicalInspectionCertificate;
    let gpsInstallationReceipt;
    if (files.photos) photos = files.photos;
    if (files.technicalInspectionCertificate)
      technicalInspectionCertificate = files.technicalInspectionCertificate[0];
    if (files.gpsInstallationReceipt)
      gpsInstallationReceipt = files.gpsInstallationReceipt[0];
    console.log('ppppppppppppppppppppppppppppppppppppppppppppp: ', photos);
    if (files.photos?.length! < 6) {
      // throw new RpcException(/
      //   'At least 6 photos are required. Please upload more photos.',
      // );
      // throw new HttpException(
      //   {
      //     success: false,
      //     message: 'At least 6 photos are required. Please upload more photos.',
      //     data: null,
      //   },
      //   HttpStatus.BAD_REQUEST,
      // );
    }
    try {
      uploadedFiles = await Promise.all(
        photos.map((file) => uploadToSpaces(file, 'cars')),
      );
      if (technicalInspectionCertificate) {
        uploadedFiles2.technicalInspectionCertificate = await uploadToSpaces(
          technicalInspectionCertificate,
          'cars/technicalInspectionCertificate',
        );
      }
      if (gpsInstallationReceipt) {
        uploadedFiles2.gpsInstallationReceipt = await uploadToSpaces(
          gpsInstallationReceipt,
          'cars/gpsInstallationReceipt',
        );
      }
    } catch (err) {
      console.log('space error: ', err.message, err.statusCode, err);
      throw new RpcException(
        err.message || 'Error uploading files to Cloudinary',
      );
    }


    // Photo slots + documents (see common/car-files.ts). Read from the raw body:
    // the DTO whitelist drops unknown fields.
    let documentUploads: { url: string; name: string | null }[] = [];
    try {
      documentUploads = await Promise.all(
        (files?.documentFiles || []).map(async (f) => ({
          url: await uploadToSpaces(f, 'cars/documents'),
          name: f.originalname || null,
        })),
      );
    } catch (err) {
      throw new RpcException(err?.message || 'Could not upload the documents');
    }
    const fileInput = {
      photoSlots: req.body?.photoSlots,
      extraPhotos: req.body?.extraPhotos,
      documents: req.body?.documents,
    };

    return this.carClient.send(PATTERNS.CAR_CREATE, {
      headers: { authorization: authHeader },
      carData: dto,
      hostId: dto.hostId,
      photos: uploadedFiles,
      otherFiles: uploadedFiles2,
      fileInput,
      documentUploads,
    });
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'photos', maxCount: 20 }, // was 10 — 15 guide photos + extras
        { name: 'technicalInspectionCertificate', maxCount: 1 },
        { name: 'gpsInstallationReceipt', maxCount: 1 },
        { name: 'documentFiles', maxCount: 7 }, // was 6 — added licence back // Libre, insurance… (image or PDF)
      ],
      { storage: multer.memoryStorage() },
    ),
  )
  async updateCar(
    @Req() req,
    @UploadedFiles()
    files: {
      photos?: Express.Multer.File[];
      technicalInspectionCertificate?: Express.Multer.File[];
      gpsInstallationReceipt?: Express.Multer.File[];
      documentFiles?: Express.Multer.File[];
    },
    @Param('id') id: string,
    @Body() dto: Partial<CarDto>,
  ) {
    const authHeader = req.headers['authorization'] || null;

    let uploadedFiles: string[] = [];
    let uploadedFiles2: any = {};

    let photos: any[] = [];
    let technicalInspectionCertificate;
    let gpsInstallationReceipt;
    if (files.photos) photos = files.photos;
    if (files.technicalInspectionCertificate)
      technicalInspectionCertificate = files.technicalInspectionCertificate[0];
    if (files.gpsInstallationReceipt)
      gpsInstallationReceipt = files.gpsInstallationReceipt[0];
    console.log('ppppppppppppppppppppppppppppppppppppppppppppp: ', photos);
    if (files.photos?.length! < 6) {
      // throw new RpcException(
      //   'At least 6 photos are required. Please upload more photos.',
      // );
      // throw new HttpException(
      //   {
      //     success: false,
      //     message: 'At least 6 photos are required. Please upload more photos.',
      //     data: null,
      //   },
      //   HttpStatus.BAD_REQUEST,
      // );
    }
    try {
      uploadedFiles = await Promise.all(
        photos.map((file) => uploadToSpaces(file, 'cars/')),
      );
      if (technicalInspectionCertificate) {
        uploadedFiles2.technicalInspectionCertificate = await uploadToSpaces(
          technicalInspectionCertificate,
          'cars/technicalInspectionCertificate',
        );
      }
      if (gpsInstallationReceipt) {
        uploadedFiles2.gpsInstallationReceipt = await uploadToSpaces(
          gpsInstallationReceipt,
          'cars/gpsInstallationReceipt',
        );
      }
    } catch (err) {
      console.log('space error: ', err.message, err.statusCode, err);

      throw new RpcException(
        err.message || 'Error uploading files to Cloudinary',
      );
    }

    console.log(
      'ppppppppppppppppppppppppppppppppppppppppppppp: ',
      uploadedFiles,
    );

    // throw new HttpException(
    //   {
    //     success: false,
    //     message: 'test',
    //     data: null,
    //   },
    //   HttpStatus.BAD_REQUEST,
    // );
    // return 'lksd';

    // Photo slots + documents (see common/car-files.ts). Read from the raw body:
    // the DTO whitelist drops unknown fields.
    let documentUploads: { url: string; name: string | null }[] = [];
    try {
      documentUploads = await Promise.all(
        (files?.documentFiles || []).map(async (f) => ({
          url: await uploadToSpaces(f, 'cars/documents'),
          name: f.originalname || null,
        })),
      );
    } catch (err) {
      throw new RpcException(err?.message || 'Could not upload the documents');
    }
    const fileInput = {
      photoSlots: req.body?.photoSlots,
      extraPhotos: req.body?.extraPhotos,
      documents: req.body?.documents,
    };

    return this.carClient.send(PATTERNS.CAR_UPDATE, {
      headers: { authorization: authHeader },
      carId: id,
      carData: dto,
      hostId: dto.hostId,
      photos: uploadedFiles,
      otherFiles: uploadedFiles2,
      fileInput,
      documentUploads,
    });
  }

  @Delete(':id')
  deleteCar(@Req() req, @Param('id') id: string) {
    const authHeader = req.headers['authorization'] || null;

    return this.carClient.send(PATTERNS.CAR_DELETE, {
      headers: { authorization: authHeader },
      carId: id,
    });
  }

  @Get('admin')
  searchCarsAdmin(@Query() query: ListQueryDto, @Req() req) {
    const authHeader = req.headers['authorization'] || null;

    console.log('carparams: ', query);

    return this.carClient.send(PATTERNS.CAR_SEARCH_ADMIN, {
      headers: { authorization: authHeader },
      query,
    });
  }

  @Get('admin/:id')
  getCarAdmin(@Param('id') id: string, @Req() req) {
    return this.carClient.send(PATTERNS.CAR_FIND_BY_ID_ADMIN, {
      headers: { authorization: req.headers['authorization'] || null },
      carId: id,
    });
  }

  @Get()
  searchCars(@Query() query: ListQueryDto, @Req() req) {
    const authHeader = req.headers['authorization'] || null;

    console.log('carparams: ', query);

    return this.carClient.send(PATTERNS.CAR_SEARCH, {
      headers: { authorization: authHeader },
      query,
    });
  }
  @Get(':id')
  getCar(@Param('id') id: string, @Query() query: CarDateDto, @Req() req) {
    const authHeader = req.headers['authorization'] || null;

    return this.carClient.send(PATTERNS.CAR_FIND_BY_ID, {
      headers: { authorization: authHeader },
      carId: id,
      startDate: query.startDate,
      endDate: query.endDate,
    });
  }
}
