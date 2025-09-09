import express from 'express';
import { newUser, listUsers, getUserbyID, DeleteUserbyID } from '../controllers/UsuarioController.js';
const router = express.Router();
// Definimos las rutas de Usuario
router.get('/', listUsers);
router.post('/', newUser);
router.get('/', getUserbyID);
router.delete('/:id', DeleteUserbyID);
//module.exports = router;
export default router;