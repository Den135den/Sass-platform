// src/logger/http-logger.service.ts
import { Injectable, LoggerService } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class HttpLoggerService implements LoggerService {
  private logDir = path.join(__dirname, '../../logs');
  private logFile = path.join(this.logDir, 'http.log');

  private ensureLogDir() {
    if (!fs.existsSync(this.logDir))
      fs.mkdirSync(this.logDir, { recursive: true });
  }

  log(message: string) {
    this.writeLog('LOG', message);
  }

  error(message: string, trace?: string) {
    this.writeLog('ERROR', `${message}${trace ? ' -> ' + trace : ''}`);
  }

  warn(message: string) {
    this.writeLog('WARN', message);
  }

  debug(message: string) {
    this.writeLog('DEBUG', message);
  }

  verbose(message: string) {
    this.writeLog('VERBOSE', message);
  }

  private writeLog(level: string, message: string) {
    this.ensureLogDir();
    const logMessage = `[${new Date().toISOString()}] [${level}] ${message}\n`;
    fs.appendFile(this.logFile, logMessage, { encoding: 'utf8' }, (err) => {
      if (err) console.error('Failed to write log:', err);
    });
    console.log(logMessage.trim());
  }
}
