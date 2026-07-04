import swaggerJsdoc from "swagger-jsdoc";

const options = {

    definition: {

        openapi: "3.0.3",

        info: {

            title: "API REST Restaurante",

            version: "1.0.0",

            description:
                "API REST desarrollada con Node.js, Express, Prisma ORM, PostgreSQL, JWT, API Key y Swagger."

        },

        servers: [

            {
                url: "http://localhost:3000",
                description: "Servidor Local"
            }

        ],

        components: {

            securitySchemes: {

                ApiKeyAuth: {

                    type: "apiKey",

                    in: "header",

                    name: "x-api-key"

                },

                BearerAuth: {

                    type: "http",

                    scheme: "bearer",

                    bearerFormat: "JWT"

                }

            }

        }

    },

    apis: [

        "./src/docs/*.swagger.js"

    ]

};

export default swaggerJsdoc(options);