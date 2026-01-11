import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Set global prefix to uris - for example in this case the uris used by the app start
  // with /api/
  app.setGlobalPrefix("api");

  // Use validation pipe which uses class-validator package which can be used to check that
  // DTOs have the correct shape and thorw errors accordingly
  app.useGlobalPipes(new ValidationPipe());

  // Use cors
  app.enableCors({
    origin: "http://localhost:3000",
    credentials: true,
  });

  await app.listen(8000);
}

void bootstrap();
