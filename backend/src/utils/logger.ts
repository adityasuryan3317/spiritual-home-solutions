import winston from 'winston';
import { env } from '../config/env.js';

const sensitiveKeys = ['password', 'token', 'accessToken', 'refreshToken', 'secret', 'authorization'];

const redactSensitive = winston.format((info) => {
  const maskObject = (obj: Record<string, unknown>): Record<string, unknown> => {
    const masked: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (sensitiveKeys.some((s) => key.toLowerCase().includes(s))) {
        masked[key] = '[REDACTED]';
      } else if (value && typeof value === 'object' && !Array.isArray(value)) {
        masked[key] = maskObject(value as Record<string, unknown>);
      } else {
        masked[key] = value;
      }
    }
    return masked;
  };

  if (typeof info.message === 'object' && info.message !== null) {
    info.message = maskObject(info.message as Record<string, unknown>);
  }
  return info;
});

export const logger = winston.createLogger({
  level: env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp(),
    redactSensitive(),
    env.NODE_ENV === 'production'
      ? winston.format.json()
      : winston.format.combine(
          winston.format.colorize(),
          winston.format.printf(({ level, message, timestamp }) => {
            return `[${timestamp}] ${level}: ${typeof message === 'object' ? JSON.stringify(message, null, 2) : message}`;
          })
        )
  ),
  transports: [new winston.transports.Console()]
});
