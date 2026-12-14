import { Module } from "@nestjs/common";
import {ConfigService, ConfigModule} from "@nestjs/config"; 
import {TypeOrmModule } from "@nestjs/typeorm";
import { config } from "process";
import { ProductsModule } from './products/products.module.js';
import { CategoriesModule } from './categories/categories.module.js';


@Module({
  imports: [
    ConfigModule.forRoot({isGlobal: true}),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username: config.get('DB_USER'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true
      })
    }),
    ProductsModule,
    CategoriesModule,
  ]
})

export class AppModule{}