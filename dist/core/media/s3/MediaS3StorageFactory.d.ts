import { S3Client } from '@aws-sdk/client-s3';
import { IMediaStorage } from '@waha/core/media/IMediaStorage';
import { MediaStorageFactory } from '@waha/core/media/MediaStorageFactory';
import { MediaS3StorageConfig } from '@waha/core/media/s3/MediaS3StorageConfig';
import { MediaS3UrlResolver } from '@waha/core/media/s3/MediaS3UrlResolver';
import { Logger } from 'pino';
export declare class MediaS3StorageFactory extends MediaStorageFactory {
    private s3client;
    private s3config;
    private s3url;
    private readonly defaultBucket;
    constructor(s3client: S3Client, s3config: MediaS3StorageConfig, s3url: MediaS3UrlResolver);
    build(name: string, logger: Logger): Promise<IMediaStorage>;
}
