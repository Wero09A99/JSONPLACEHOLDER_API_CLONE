import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

let cachedApp;

async function createApp() {
  if (!cachedApp) {
    const app = await NestFactory.create(AppModule);
    app.enableCors();
    cachedApp = app;
  }
  return cachedApp;
}

export default async (req, res) => {
  const app = await createApp();
  const express = app.getHttpAdapter().getInstance();
  return express(req, res);
};
