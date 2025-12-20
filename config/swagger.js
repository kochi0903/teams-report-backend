import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'BlinkIt Clone API Documentation',
      version: '1.0.0',
      description: 'API documentation for BlinkIt Clone e-commerce platform',
    },
    servers: [
      {
        url: 'http://localhost:8080',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'token'
        }
      },
    },
    security: [
      {
        bearerAuth: [],
        cookieAuth: []
      }
    ]
  },
  apis: [
    './route/*.js',
    './models/*.js'
  ],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;