import { Request, Response } from "express";
import { products } from "../data/products";

export function getProducts(req: Request, res: Response) {
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Listar produtos'
  // #swagger.description = 'Retorna todos os produtos cadastrados'

  // #swagger.responses[200] = {
  //   description: 'Lista de produtos retornada com sucesso',
  //   schema: [
  //     {
  //       id: 1,
  //       name: "Notebook",
  //       price: 3500
  //     }
  //   ]
  // }

  res.status(200).json(products);
}

export function createProduct(req: Request, res: Response) {
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Cadastrar produto'
  // #swagger.description = 'Cria um novo produto no sistema'

  // #swagger.parameters['body'] = {
  //   in: 'body',
  //   description: 'Dados do produto',
  //   required: true,
  //   schema: {
  //      name: "Notebook",
  //      price: 3500
  //   }
  // }

  // #swagger.responses[201] = {
  //   description: 'Produto criado com sucesso',
  //   schema: {
  //      id: 1,
  //      name: "Notebook",
  //      price: 3500
  //   }
  // }

  // #swagger.responses[400] = {
  //   description: 'Erro de validação'
  // }

  const { name, price } = req.body;

  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
}

export function updateProduct(req: Request, res: Response) {
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Atualizar produto'
  // #swagger.description = 'Atualiza os dados de um produto existente'

  // #swagger.parameters['id'] = {
  //    in: 'path',
  //    description: 'ID do produto',
  //    required: true,
  //    type: 'number'
  // }

  // #swagger.parameters['body'] = {
  //   in: 'body',
  //   description: 'Dados do produto',
  //   required: true,
  //   schema: {
  //      name: "Teclado Mecânico",
  //      price: 350
  //   }
  // }

  // #swagger.responses[200] = {
  //   description: 'Produto atualizado com sucesso',
  //   schema: {
  //      id: 1,
  //      name: "Teclado Mecânico",
  //      price: 350
  //   }
  // }

  // #swagger.responses[404] = {
  //   description: 'Produto não encontrado'
  // }

  const { id } = req.params;
  const { name, price } = req.body;

  const productIndex = products.findIndex(
    (product) => product.id === Number(id),
  );

  if (productIndex === -1) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }

  products[productIndex] = {
    ...products[productIndex],
    name,
    price,
  };

  res.status(200).json(products[productIndex]);
}

export function removeProduct(req: Request, res: Response) {
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Remover produto'
  // #swagger.description = 'Remove um produto pelo ID'

  // #swagger.parameters['id'] = {
  //    in: 'path',
  //    description: 'ID do produto',
  //    required: true,
  //    type: 'number'
  // }

  // #swagger.responses[200] = {
  //   description: 'Produto removido com sucesso',
  //   schema: {
  //     message: "Produto removido com sucesso"
  //   }
  // }

  // #swagger.responses[404] = {
  //   description: 'Produto não encontrado'
  // }

  const { id } = req.params;

  const productIndex = products.findIndex(
    (product) => product.id === Number(id),
  );

  if (productIndex === -1) {
    return res.status(404).json({ message: "Produto não encontrado" });
  }

  products.splice(productIndex, 1);

  res.status(200).json({ message: "Produto removido com sucesso" });
}
