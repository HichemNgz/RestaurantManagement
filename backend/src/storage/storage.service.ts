import { Injectable } from '@nestjs/common';
import { Files } from 'files-sdk';
import { neon } from 'files-sdk/neon';

const BUCKET = 'uploads';

@Injectable()
export class StorageService {
  private readonly files = new Files({
    adapter: neon({ bucket: BUCKET }),
  });

  async uploadText(key: string, body: string) {
    await this.files.upload(key, body, { contentType: 'text/plain' });
    return { bucket: BUCKET, key };
  }

  async downloadText(key: string) {
    const file = await this.files.download(key);
    return file.text();
  }

  async deleteObject(key: string) {
    await this.files.delete(key);
  }

  async probeRoundTrip() {
    const key = `health/${Date.now()}-${Math.random().toString(36).slice(2)}.txt`;
    const payload = `neon-object-storage-ok:${Date.now()}`;

    await this.uploadText(key, payload);
    const downloaded = await this.downloadText(key);
    await this.deleteObject(key);

    return {
      ok: downloaded === payload,
      bucket: BUCKET,
      key,
      matched: downloaded === payload,
    };
  }
}
