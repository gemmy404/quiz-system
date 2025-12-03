import {Module, ValidationPipe} from '@nestjs/common';
import {ConfigModule} from "@nestjs/config";
import {MongooseModule} from "@nestjs/mongoose";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        MongooseModule.forRoot(process.env.DATABASE_URL!),
    ],
    providers: [
        {
            provide: 'APP_PIPE',
            useValue: new ValidationPipe({whitelist: true, forbidNonWhitelisted: true, transform: true}),
        },
    ]
})
export class AppModule {
}
