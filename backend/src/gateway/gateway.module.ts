import { Module } from '@nestjs/common';
import { AuthGatewayController } from './auth.gateway.controller';
import { UserGatewayController } from './user.gateway.controller';
import { MicroserviceClientsModule } from './clients.module';
import { StaffGatewayController } from './staff.gateway.controller';
import { AccessControlGatewayController } from './access_control.gateway.controller';
import { CarModelGatewayController } from './car-model.gateway.controller';
import { CarMakeGatewayController } from './car-make.gateway.controller';
import { CarGatewayController } from './car.gatway.controller';
import { BookingGatewayController } from './booking.gateway.controller';
import { ReviewGatewayController } from './review.gateway.controller';
import { DisputeGatewayController } from './dispute.gateway.controller';
import { CancellationPolicyGatewayController } from './cancellation-policy.gateway.controller';
import { MessageGatewayController } from './message.gateway.controller';
import { PaymentGatewayController } from './payment.gateway.controller';
import { CarTypeGatewayController } from './car-type.gateway.controller';
import { ConfigModule } from '@nestjs/config';
import { RentalRequestGatewayController } from './rental-request.gateway.controller';
import { NotificationGatewayController } from './notification.gateway.controller';
import { LocationGatewayController } from './location.gateway.controller';
import { ContractGatewayController } from './contract.gateway.controller';
import { SupplierGatewayController } from './supplier.gateway.controller';
import { AttributionGatewayController } from './attribution.gateway.controller';
import { AttributionService } from './attribution.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    MicroserviceClientsModule,
  ],
  controllers: [
    AuthGatewayController,
    UserGatewayController,
    StaffGatewayController,
    AccessControlGatewayController,
    CarModelGatewayController,
    CarMakeGatewayController,
    CarGatewayController,
    BookingGatewayController,
    ReviewGatewayController,
    DisputeGatewayController,
    CancellationPolicyGatewayController,
    MessageGatewayController,
    PaymentGatewayController,
    CarTypeGatewayController,
    RentalRequestGatewayController,
    NotificationGatewayController,
    LocationGatewayController,
    ContractGatewayController,
    SupplierGatewayController,
    AttributionGatewayController,
  ],
  providers: [AttributionService],
})
export class GatewayModule {}
