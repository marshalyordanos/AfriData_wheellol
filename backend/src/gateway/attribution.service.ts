import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ZomaGebeyaClient } from './zomagebeya.client';

// Waits before each retry when ZomaGebeya is down or busy
const RETRY_DELAYS_MS = [5_000, 30_000, 120_000, 600_000];
const MAX_RETRY_DELAY_MS = 600_000;
// The endpoint is public, so limit how many reports can wait in memory
const MAX_PENDING = 500;

/** Forwards app installs that came from a ZomaGebeya marketer link. */
@Injectable()
export class AttributionService {
  private readonly logger = new Logger(AttributionService.name);
  private readonly client: ZomaGebeyaClient | null;
  private pending = 0;

  constructor() {
    try {
      this.client = ZomaGebeyaClient.fromEnv();
    } catch (error) {
      this.client = null;
      this.logger.warn(`Install reports are off: ${(error as Error).message}`);
    }
  }

  /** Returns at once; the report is sent in the background. */
  acceptInstall(referrerUrl: string, installBeginTimestamp: number): void {
    // Organic installs have no marketer to credit
    if (!referrerUrl.includes('zomagebeya')) return;

    // 503 makes the app try again on its next launch, so the install is not lost
    if (!this.client || this.pending >= MAX_PENDING) {
      throw new ServiceUnavailableException(
        'Install reports are not available right now',
      );
    }

    this.pending++;
    void this.forward(this.client, referrerUrl, installBeginTimestamp).finally(
      () => this.pending--,
    );
  }

  /** Never throws. Repeats are safe: ZomaGebeya counts each install once. */
  private async forward(
    client: ZomaGebeyaClient,
    referrerUrl: string,
    installBeginTimestamp: number,
  ): Promise<void> {
    // JSON.stringify also escapes line breaks, so callers cannot fake log lines
    const install = JSON.stringify({ referrerUrl, installBeginTimestamp });

    for (let attempt = 0; ; attempt++) {
      let problem: string;
      let retryAfterMs = 0;

      try {
        const res = await client.reportInstall(
          referrerUrl,
          installBeginTimestamp,
        );
        if (res.status === 200 || res.status === 201) {
          this.logger.log(`Install reported to ZomaGebeya: ${install}`);
          return;
        }
        problem = `${res.status} ${res.body.slice(0, 300)}`;
        if (res.status !== 429 && res.status < 500) {
          // 400/404 = unknown link, 401 = key or clock problem: a retry won't help
          this.logger.error(`ZomaGebeya refused ${install}: ${problem}`);
          return;
        }
        retryAfterMs = (res.retryAfterSeconds ?? 0) * 1000;
      } catch (error) {
        problem = (error as Error).message;
      }

      if (attempt >= RETRY_DELAYS_MS.length) {
        this.logger.error(`Gave up reporting ${install}: ${problem}`);
        return;
      }
      const delay = Math.min(
        Math.max(RETRY_DELAYS_MS[attempt], retryAfterMs),
        MAX_RETRY_DELAY_MS,
      );
      this.logger.warn(
        `ZomaGebeya not reachable, retry in ${delay / 1000}s: ${problem}`,
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}
