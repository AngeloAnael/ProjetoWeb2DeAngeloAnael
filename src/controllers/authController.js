import * as authService from '../services/authService.js';

export async function registrar(req, res) {
  const resultado = await authService.registrar(req.body);
  res.status(201).json(resultado);
}

export async function login(req, res) {
  const resultado = await authService.login(req.body);
  res.json(resultado);
}
