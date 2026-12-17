import { Prisma } from '@prisma/client';

// What people who are not staff may see of a car and its owner.
// Anyone can browse and book without signing in, so never send the owner's
// phone / password / OTP, the car papers or the GPS login from a public endpoint.

/** Car columns only staff and the car's owner may see. */
export const CAR_PRIVATE_FIELDS = {
  documents: true,
  technicalInspectionCertificateUrl: true,
  rejectionReason: true,
  gpsDeviceBrand: true,
  gpsImeiNumber: true,
  gpsPlatformUrl: true,
  gpsPlatformUsername: true,
  gpsPlatformPassword: true,
  gpsSubscriptionExpiryDate: true,
  gpsInstallationReceiptUrl: true,
} satisfies Prisma.CarOmit;

/** The part of a user other people may see. */
export const PUBLIC_USER_SELECT = {
  id: true,
  firstName: true,
  lastName: true,
  profilePhoto: true,
  isVerified: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

/** Never sent to anyone, not even staff. */
export const USER_SECRET_FIELDS = {
  password: true,
  tempPassword: true,
  otp: true,
} satisfies Prisma.UserOmit;
