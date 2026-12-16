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

  /** Throws when ZG_KEY_ID / ZG_PRIVATE_KEY are missing or the key is unreadable. */
  static fromEnv(env: NodeJS.ProcessEnv = process.env): ZomaGebeyaClient {
    const keyId = env.ZG_KEY_ID?.trim();
    const rawKey = env.ZG_PRIVATE_KEY?.trim();
    if (!keyId || !rawKey) {
      throw new Error('ZG_KEY_ID and ZG_PRIVATE_KEY are not set');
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
      throw new Error('ZG_PRIVATE_KEY is not a valid zgsk_ key');
    }

    return new ZomaGebeyaClient(
      keyId,
      privateKey,
      (env.ZG_BASE_URL?.trim() || DEFAULT_BASE_URL).replace(/\/+$/, ''),
      env.ZG_PACKAGE?.trim() || DEFAULT_PACKAGE,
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
