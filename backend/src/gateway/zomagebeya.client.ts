import { createHash, createPrivateKey, KeyObject, sign } from 'crypto';

// Signed calls to ZomaGebeya (https://api.zomagebeya.com/docs/server-integration).
// The private key stays on this server: it must never be put in the mobile app.

const DEFAULT_BASE_URL = 'https://api.zomagebeya.com';
const DEFAULT_PACKAGE = 'com.marshalyordanos32.AfriCar3'; // the live Play Store app
const REQUEST_TIMEOUT_MS = 15_000;

export interface ZomaGebeyaResponse {
  status: number;
  body: string;
  retryAfterSeconds: number | null;
}

export class ZomaGebeyaClient {
  private constructor(
    private readonly keyId: string,
    private readonly privateKey: KeyObject,
    private readonly baseUrl: string,
    readonly packageName: string,
  ) {}

  /**
   * Reads ZOMAGEBEYA_API_URL, ZOMAGEBEYA_WHEELLOL_TRACKING_JWT (the zgsk_ private
   * key) and WHEELLOL_PACKAGE_NAME. ZomaGebeya also refuses every request without
   * the ID of that key: ZOMAGEBEYA_WHEELLOL_KEY_ID. Throws when something is missing.
   */
  static fromEnv(env: NodeJS.ProcessEnv = process.env): ZomaGebeyaClient {
    const rawKey = env.ZOMAGEBEYA_WHEELLOL_TRACKING_JWT?.trim();
    const keyId = env.ZOMAGEBEYA_WHEELLOL_KEY_ID?.trim();
    if (!rawKey) {
      throw new Error('ZOMAGEBEYA_WHEELLOL_TRACKING_JWT is not set');
    }

    let privateKey: KeyObject;
    try {
      privateKey = createPrivateKey({
        key: Buffer.from(rawKey.replace(/^zgsk_/, ''), 'base64url'),
        format: 'der',
        type: 'pkcs8',
      });
    } catch {
      // do not include the original error: it must never leak key material
      throw new Error(
        'ZOMAGEBEYA_WHEELLOL_TRACKING_JWT is not a valid zgsk_ key',
      );
    }
    if (!keyId) {
      throw new Error(
        'ZOMAGEBEYA_WHEELLOL_KEY_ID is not set (ZomaGebeya answers 401 without it)',
      );
    }

    return new ZomaGebeyaClient(
      keyId,
      privateKey,
      (env.ZOMAGEBEYA_API_URL?.trim() || DEFAULT_BASE_URL).replace(/\/+$/, ''),
      env.WHEELLOL_PACKAGE_NAME?.trim() || DEFAULT_PACKAGE,
    );
  }

  /** Checks the key and signature. ZomaGebeya records nothing. */
  testConnection(): Promise<ZomaGebeyaResponse> {
    return this.post('test', '');
  }

  reportInstall(
    referrerUrl: string,
    installBeginTimestamp: number,
  ): Promise<ZomaGebeyaResponse> {
    return this.post(
      'track',
      JSON.stringify({
        referrerData: {
          referrer_url: referrerUrl,
          install_begin_timestamp: installBeginTimestamp,
        },
      }),
    );
  }

  private async post(
    action: 'test' | 'track',
    body: string,
  ): Promise<ZomaGebeyaResponse> {
    const path = `/api/v1/googleplay/${this.packageName}/${action}`;
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const bodyHash = createHash('sha256').update(body).digest('hex');
    const signature = sign(
      null,
      Buffer.from(`${timestamp}.POST.${path}.${bodyHash}`),
      this.privateKey,
    ).toString('base64');

    // fetch, not axios: the bytes sent must be exactly the bytes signed
    const response = await fetch(this.baseUrl + path, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-ZG-Key-Id': this.keyId,
        'X-ZG-Timestamp': timestamp,
        'X-ZG-Signature': signature,
      },
      body: body || undefined,
      redirect: 'manual',
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    const retryAfter = Number(response.headers.get('retry-after'));
    return {
      status: response.status,
      body: await response.text(),
      retryAfterSeconds: retryAfter > 0 ? retryAfter : null,
    };
  }
}
