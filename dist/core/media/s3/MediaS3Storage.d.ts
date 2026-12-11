import { S3Client } from '@aws-sdk/client-s3';
import { IMediaStorage, MediaData, MediaStorageData } from '@waha/core/media/IMediaStorage';
import { MediaS3UrlResolver } from '@waha/core/media/s3/MediaS3UrlResolver';
import { Logger } from 'pino';
export declare class MediaS3Storage implements IMediaStorage {
    private client;
    private mediaS3UrlResolver;
    private bucket;
    protected log: Logger;
    ASCII_KEYS: Set<string>;
    constructor(client: S3Client, mediaS3UrlResolver: MediaS3UrlResolver, bucket: string, log: Logger);
    init(): Promise<void>;
    private getKey;
    save(buffer: Buffer, data: MediaData): Promise<boolean>;
    exists(data: MediaData): Promise<boolean>;
    getStorageData(data: MediaData): Promise<MediaStorageData>;
    purge(): Promise<void>;
    private createBucketIfNotExist;
    private createBucket;
    private bucketExists;
    close(): Promise<void>;
}
