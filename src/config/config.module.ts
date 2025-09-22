import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigMoulde } from '@nestjs/config';
import configuration from './configuration';
@Module({
  imports: [
    NestConfigMoulde.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: `.env`,
    }),
  ],
})
export class ConfigModule {}
