import {NestFactory} from '@nestjs/core';
import {AppModule} from './app.module';
import {DocumentBuilder, SwaggerModule} from "@nestjs/swagger";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    const description: string =
        'Quiz System API Manage quizzes, questions, and ' +
        'user submissions with automated scoring and result tracking';
    const config = new DocumentBuilder()
        .setTitle('Quiz System')
        .setDescription(description)
        .setVersion('1.0')
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api-docs', app, document);

    await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
