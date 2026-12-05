import swaggerJsdoc from "swagger-jsdoc";
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Graduation Project API",
            version: "1.0.0",
            description: "API Documentation for Graduation Project",
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Development Server",
            },
        ],
        components: {
            schemas: {
                Signal: {
                    type: "object",
                    properties: {
                        _id: {
                            type: "string",
                            example: "6afc5405657f907368affaf3",
                        },
                        signalId: {
                            type: "integer",
                            example: 0,
                        },
                        ar: {
                            type: "string",
                            example: "0",
                        },
                        label: {
                            type: "string",
                            example: "0",
                        },
                        en: {
                            type: "string",
                            example: "0",
                        },
                        cat: {
                            type: "string",
                            example: "numbers",
                        },
                        aliases: {
                            type: "array",
                            items: {
                                type: "string",
                            },
                            example: [],
                        },
                        videoUrl: {
                            type: "string",
                            example: "/signals/0001.mp4",
                        },
                        posterUrl: {
                            type: "string",
                            example: "/signals/0001.jpg",
                        },
                        createdAt: {
                            type: "string",
                            format: "date-time",
                        },
                        updatedAt: {
                            type: "string",
                            format: "date-time",
                        },
                    },
                },
            },
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },
    apis: ["./src/routes/*.{js,ts}"],
};
const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
//# sourceMappingURL=swagger.js.map