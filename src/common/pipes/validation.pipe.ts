import { ValidationPipe } from '@nestjs/common';

export const AppValidationPipe = new ValidationPipe({
    whitelist: true,             // hanya terima properti yang ada di DTO
    forbidNonWhitelisted: true,  // error kalau ada properti tambahan
    transform: true,             // otomatis convert tipe, misal string "5" jadi number
    transformOptions: {
        enableImplicitConversion: true, // otomatis convert tipe dasar
    },
});
