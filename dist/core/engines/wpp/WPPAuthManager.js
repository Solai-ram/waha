"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WPPAuthManager = void 0;
const enums_dto_1 = require("../../../structures/enums.dto");
const promiseTimeout_1 = require("../../../utils/promiseTimeout");
const SinglePeriodicJobRunner_1 = require("../../../utils/SinglePeriodicJobRunner");
const fs = require("fs-extra");
const fsp = require("fs/promises");
const path = require("path");
const REQUIRED_DIRS = ['Default', 'IndexedDB', 'Local Storage'];
const INITIAL_DELAY_MS = 60000;
class WPPAuthManager {
    constructor(store, sessionName, userDataDir, zipper, logger, getStatus, backupIntervalMs = INITIAL_DELAY_MS) {
        this.store = store;
        this.sessionName = sessionName;
        this.userDataDir = userDataDir;
        this.zipper = zipper;
        this.logger = logger;
        this.getStatus = getStatus;
        this.backupIntervalMs = backupIntervalMs;
        this.backupRunner = null;
    }
    async beforeStart() {
        const sessionExists = await this.store.sessionExists(this.sessionName);
        if (!sessionExists) {
            this.logger.info('No remote WPP session found, starting fresh');
            await this.removePathSilently(this.userDataDir);
            return;
        }
        this.logger.info('Remote WPP session found, restoring...');
        const data = await this.store.load(this.sessionName);
        if (!data) {
            this.logger.warn('Remote WPP session data is empty, starting fresh');
            return;
        }
        const zipPath = this.getZipPath();
        await fsp.mkdir(path.dirname(zipPath), { recursive: true });
        await fsp.writeFile(zipPath, data);
        await this.removePathSilently(this.userDataDir);
        await this.zipper.uncompress(zipPath, this.userDataDir);
        await this.removePathSilently(zipPath);
        await this.removeSingletonFiles(this.userDataDir);
        await (0, promiseTimeout_1.sleep)(2000);
        this.logger.info('Remote WPP session restored successfully');
    }
    async afterConnected() {
        if (this.backupRunner) {
            return;
        }
        this.backupRunner = new SinglePeriodicJobRunner_1.SinglePeriodicJobRunner('WPP Auth Backup', this.backupIntervalMs, this.logger);
        this.backupRunner.start(() => this.saveSnapshot());
    }
    async saveSnapshot() {
        if (this.getStatus() !== enums_dto_1.WAHASessionStatus.WORKING) {
            this.logger.debug('Skipping WPP snapshot - session not WORKING');
            return;
        }
        this.logger.debug('Saving WPP session snapshot...');
        const tempDir = this.getTempDir();
        const zipPath = this.getZipPath();
        try {
            await fs.copy(this.userDataDir, tempDir);
            await this.zipper.compress(tempDir, zipPath);
            const data = await fsp.readFile(zipPath);
            await this.store.save(this.sessionName, data);
            this.logger.info('WPP session snapshot saved');
        }
        finally {
            await this.removePathSilently(tempDir);
            await this.removePathSilently(zipPath);
        }
    }
    async stop() {
        var _a;
        (_a = this.backupRunner) === null || _a === void 0 ? void 0 : _a.stop();
        this.backupRunner = null;
    }
    async deleteMetadata(tempDir) {
        const dirsToScan = [tempDir, path.join(tempDir, 'Default')];
        for (const dir of dirsToScan) {
            const exists = await fs.pathExists(dir);
            if (!exists) {
                continue;
            }
            const entries = await fsp.readdir(dir);
            for (const entry of entries) {
                if (REQUIRED_DIRS.includes(entry)) {
                    continue;
                }
                await this.removePathSilently(path.join(dir, entry));
            }
        }
    }
    async removeSingletonFiles(dir) {
        const exists = await fs.pathExists(dir);
        if (!exists) {
            return;
        }
        const files = await fsp.readdir(dir);
        for (const file of files) {
            if (!file.startsWith('Singleton')) {
                continue;
            }
            await this.removePathSilently(path.join(dir, file));
        }
    }
    async removePathSilently(targetPath) {
        try {
            await fsp.rm(targetPath, { recursive: true, force: true, maxRetries: 4 });
        }
        catch (err) {
            this.logger.error(err, `Failed to remove: ${targetPath}`);
        }
    }
    getTempDir() {
        return `/tmp/wpp_temp_${this.sessionName}`;
    }
    getZipPath() {
        return `/tmp/wpp_session_${this.sessionName}.zip`;
    }
}
exports.WPPAuthManager = WPPAuthManager;
//# sourceMappingURL=WPPAuthManager.js.map