import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import corsOptions from './common/cors.config';

let cachedApp;

async function createApp() {
  if (!cachedApp) {
    const app = await NestFactory.create(AppModule);
    app.enableCors(corsOptions);
    await app.init();
    cachedApp = app;
  }
  return cachedApp;
}

export default async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type,Accept,Authorization,X-Requested-With',
      'Access-Control-Max-Age': '86400',
    });
    res.end();
    return;
  }

  const app = await createApp();
  const express = app.getHttpAdapter().getInstance();
  return express(req, res);
};
