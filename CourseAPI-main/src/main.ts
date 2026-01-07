import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import {
  DocumentBuilder,
  SwaggerCustomOptions,
  SwaggerModule,
} from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  // 1. Configuração de CORS Segura
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // 2. Pipes Globais (Validação Rígida)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove campos que não estão no DTO
      forbidNonWhitelisted: true, // Lança erro se enviarem campos extras
      transform: true, // Converte tipos automaticamente (ex: string "1" virar number 1)
      validationError: {
        target: false,
        value: false,
      },
    }),
  );

  // 3. Configuração do DocumentBuilder (Nível Enterprise)
  const config = new DocumentBuilder()
    .setTitle('Course API - Enterprise Edition')
    .setDescription(
      `
      ## 🚀 Visão Geral
      API robusta para gerenciamento de Empresas (Enterprises) e Leads, desenvolvida com arquitetura escalável.
      
      ### 📚 Principais Recursos
      - **Gerenciamento de Empresas**: CRUD completo com validação de CNPJ.
      - **Captura de Leads**: Associação automática e validação de contatos.
      - **Autenticação Segura**: Sistema de Login via JWT (Argon2 Hashing).
      
      ### 🔐 Autenticação
      Esta API utiliza **Bearer Token (JWT)**. 
      1. Faça login na rota \`/auth/login\`.
      2. Copie o \`access_token\`.
      3. Clique no botão **Authorize** abaixo e digite: \`Bearer SEU_TOKEN\`.
      
      ---
      *Desenvolvido pela Equipe de Engenharia.*
      `,
    )
    .setVersion('1.0.0')
    .setTermsOfService('http://swagger.io/terms/')
    .setContact(
      'Suporte Técnico',
      'https://seusite.com/suporte',
      'suporte@seusite.com',
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')

    // 4. Definição de Servidores (Ambientes)
    .addServer('http://localhost:8080', 'Ambiente de Desenvolvimento (Local)')
    .addServer('https://api.staging.seusite.com', 'Ambiente de Staging')
    .addServer('https://api.seusite.com', 'Ambiente de Produção')

    // 5. Configuração de Segurança (Cadeado do Swagger)
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Insira seu token JWT aqui',
        in: 'header',
      },
      'JWT-auth', // Esse nome deve ser igual ao usado no @ApiBearerAuth() nos controllers
    )

    // 6. Tags Organizadas
    .addTag('Authentication', 'Operações de Login e validação de token')
    .addTag('Users', 'Gestão de usuários do sistema (Admin)')
    .addTag('Enterprises', 'Gestão de empresas parceiras')
    .addTag('Leads', 'Gestão de potenciais clientes')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // 7. Customização da Interface (UI UX)
  const customOptions: SwaggerCustomOptions = {
    customSiteTitle: 'Course API Docs',
    customCss: '.swagger-ui .topbar { display: none }', // Esconde a barra verde feia do Swagger no topo
    swaggerOptions: {
      persistAuthorization: true, // Mantém o token salvo mesmo se der F5 na página
      docExpansion: 'none', // Começa com tudo fechado (mais limpo visualmente)
      filter: true, // Habilita uma barra de pesquisa para filtrar endpoints
      tagsSorter: 'alpha', // Ordena as tags (Enterprises, Leads) alfabeticamente
      operationsSorter: 'method', // Ordena por método (GET, POST, etc) ou 'alpha'
    },
  };

  SwaggerModule.setup('docs', app, document, {
    ...customOptions,
    jsonDocumentUrl: 'docs/json',
  });

  const port = process.env.PORT || 8080;
  await app.listen(port);

  logger.log(`🚀 Application is running on: http://localhost:${port}`);
  logger.log(`📑 Swagger Docs available at: http://localhost:${port}/docs`);
}
bootstrap();
