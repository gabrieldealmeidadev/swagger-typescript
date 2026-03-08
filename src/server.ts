import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerFile from "../src/swagger-output.json";

import userRoutes from "./routes/userRoutes";
import productRoutes from "./routes/productRoutes";

const server = express();

const PORT = 3000;

server.use(cors());
server.use(express.json());

server.use("/users", userRoutes);
server.use("/products", productRoutes);

server.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));

server.get("/", (request, response) => {
  response.send({ message: `Servidor rodando na porta ${PORT}` });
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Acesse a documentação http://localhost:3000/docs`);
});
