import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validasi otomatis semua request body menggunakan class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,      // Hapus properti yang tidak ada di DTO
      forbidNonWhitelisted: true,
      transform: true,      // Otomatis konversi tipe data
    }),
  );

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Library Management API')
    .setDescription(
      `API untuk sistem manajemen perpustakaan mini.
      
      ## Fitur:
      - Manajemen buku dan stok
      - Manajemen member
      - Peminjaman dan pengembalian buku
      - Sistem penalti otomatis
      
      ## Business Rules:
      - Member maksimal meminjam **2 buku**
      - Peminjaman lebih dari **7 hari** → penalti **3 hari** tidak bisa pinjam`,
    )
    .setVersion('1.0.0')
    .addTag('Books', 'Operasi terkait buku')
    .addTag('Members', 'Operasi terkait member')
    .addTag('Borrowing', 'Operasi peminjaman dan pengembalian')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      defaultModelsExpandDepth: 2,
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📚 Swagger docs: http://localhost:${port}/api`);
}

bootstrap();
