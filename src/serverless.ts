import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from './common/setup-swagger';

let cachedApp;

async function createApp() {
  if (!cachedApp) {
    const app = await NestFactory.create(AppModule);
    app.enableCors();
    setupSwagger(app);
    await app.init();
    cachedApp = app;
  }
  return cachedApp;
}

export default async (req, res) => {
  const app = await createApp();
  const express = app.getHttpAdapter().getInstance();
  return express(req, res);
};
