import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      username: "postgres",
      host: "localhost",
      port: 5432,
      database: "testing",
      password: "2200",
      synchronize: true,
      entities: [User]
    }),
    UsersModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}