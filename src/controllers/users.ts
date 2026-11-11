import fs from 'node:fs/promises';
import path from 'node:path';
import type { RequestHandler } from 'express';

type User = {
  _id: string;
  name: string;
  about: string;
  avatar: string;
};

const usersPath = path.join(import.meta.dirname, '../../data/users.json');

const getUsers: RequestHandler = async (_req, res) => {
  const data = await fs.readFile(usersPath, 'utf8');
  res.json(JSON.parse(data));
};

const getUserById: RequestHandler = async (req, res) => {
  const data = await fs.readFile(usersPath, 'utf8');
  const users = JSON.parse(data) as User[];
  const user = users.find(({ _id }) => _id === req.params.userId);

  if (!user) {
    res.status(404).json({ message: 'ID de usuario no encontrado' });
    return;
  }

  res.json(user);
};

export { getUsers, getUserById };
