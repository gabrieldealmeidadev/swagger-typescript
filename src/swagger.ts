import swaggerAutogen from "swagger-autogen";

const doc = {
  info: {
    title: "API Usuários",
    description: "API com autenticação e autorização",
  },
  host: "localhost:3000",
  schemes: ["http"],
};

const outputFile = "./swagger-output.json";
const routes = ["./src/server.ts"];

swaggerAutogen()(outputFile, routes, doc);
