import { app } from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import http from 'http';

let server: http.Server;

async function bootstrap() {
  await connectDB();

  server = app.listen(env.PORT, () => {
    logger.info(`🚀 Spiritual Home Solutions Backend is live!`);
    console.log(`\n  ➜  Local:    http://localhost:${env.PORT}/`);
    console.log(`  ➜  API:      http://localhost:${env.PORT}/api/v1`);
    console.log(`  ➜  Health:   http://localhost:${env.PORT}/health`);
    console.log(`  ➜  Projects: http://localhost:${env.PORT}/api/v1/projects\n`);
  });

  const shutdown = async (signal: string) => {
    logger.info(`Received ${signal}. Shutting down gracefully...`);
    if (server) {
      server.close(async () => {
        logger.info('HTTP server closed.');
        await disconnectDB();
        process.exit(0);
      });
    } else {
      process.exit(0);
    }
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

process.on('unhandledRejection', (reason: unknown) => {
  logger.error('Unhandled Promise Rejection:', reason);
});

process.on('uncaughtException', (error: Error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

bootstrap();
