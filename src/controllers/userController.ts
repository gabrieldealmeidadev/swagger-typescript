import { Request, Response } from "express";
import { users } from "../data/users";

export function getUsers(req: Request, res: Response) {
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Listar usuários'
  // #swagger.description = 'Retorna todos os usuários cadastrados no sistema'

  // #swagger.responses[200] = {
  //   description: 'Lista de usuários retornada com sucesso',
  //   schema: [
  //     {
  //       id: 1,
  //       name: "Gabriel",
  //       email: "gabriel@email.com",
  //       role: "admin"
  //     }
  //   ]
  // }

  res.status(200).json(users);
}

export function createUser(req: Request, res: Response) {
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Criar usuário'
  // #swagger.description = 'Cria um novo usuário no sistema'

  // #swagger.parameters['body'] = {
  //   in: 'body',
  //   description: 'Dados do usuário',
  //   required: true,
  //   schema: {
  //      name: "Gabriel",
  //      email: "gabriel@email.com",
  //      password: "123456",
  //      role: "user"
  //   }
  // }

  // #swagger.responses[201] = {
  //   description: 'Usuário criado com sucesso',
  //   schema: {
  //      id: 1,
  //      name: "Gabriel",
  //      email: "gabriel@email.com",
  //      role: "user"
  //   }
  // }

  // #swagger.responses[400] = {
  //   description: 'Erro de validação'
  // }

  const { name, email, password, role } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    role,
  };

  users.push(newUser);

  res.status(201).json(newUser);
}

export function updateUser(req: Request, res: Response) {
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Atualizar usuário'
  // #swagger.description = 'Atualiza os dados de um usuário existente'

  // #swagger.parameters['id'] = {
  //    in: 'path',
  //    description: 'ID do usuário',
  //    required: true,
  //    type: 'number'
  // }

  // #swagger.parameters['body'] = {
  //   in: 'body',
  //   description: 'Dados para atualizar o usuário',
  //   required: true,
  //   schema: {
  //      name: "Gabriel",
  //      email: "gabriel@email.com",
  //      password: "123456",
  //      role: "user"
  //   }
  // }

  // #swagger.responses[200] = {
  //   description: 'Usuário atualizado com sucesso',
  //   schema: {
  //      id: 1,
  //      name: "Gabriel",
  //      email: "gabriel@email.com",
  //      role: "user"
  //   }
  // }

  // #swagger.responses[404] = {
  //   description: 'Usuário não encontrado'
  // }

  const { id } = req.params;
  const { name, email, password, role } = req.body;

  const userIndex = users.findIndex((user) => user.id === Number(id));

  if (userIndex === -1) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  users[userIndex] = {
    ...users[userIndex],
    name,
    email,
    password,
    role,
  };

  res.status(200).json(users[userIndex]);
}

export function removeUser(req: Request, res: Response) {
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Remover usuário'
  // #swagger.description = 'Remove um usuário do sistema pelo ID'

  // #swagger.parameters['id'] = {
  //    in: 'path',
  //    description: 'ID do usuário que será removido',
  //    required: true,
  //    type: 'number'
  // }

  // #swagger.responses[200] = {
  //   description: 'Usuário removido com sucesso',
  //   schema: {
  //     message: "Usuário removido com sucesso"
  //   }
  // }

  // #swagger.responses[404] = {
  //   description: 'Usuário não encontrado'
  // }

  const { id } = req.params;

  const userIndex = users.findIndex((user) => user.id === Number(id));

  if (userIndex === -1) {
    return res.status(404).json({ message: "Usuário não encontrado" });
  }

  users.splice(userIndex, 1);

  res.status(200).json({ message: "Usuário removido com sucesso" });
}
