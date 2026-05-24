import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma';
import { verificarToken } from '../middlewares/auth';

const router = Router();
const senhaForteRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+={}\[\]:;<>|./?-]).{6,}$/;

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, senha } = req.body;
    const admin = await prisma.admins.findUnique({ where: { email } });

    if (!admin || !admin.senha) {
      return res.status(401).json({ erro: "Credenciais inválidas." });
    }

    const senhaValida = await bcrypt.compare(senha, admin.senha);
    if (!senhaValida) {
      return res.status(401).json({ erro: "Credenciais inválidas." });
    }

    const token = jwt.sign(
      { id: admin.id, nivel: admin.nivel },
      process.env.JWT_SECRET as string,
      { expiresIn: '1d' }
    );

    res.json({ 
      token, 
      nome: admin.nome, 
      nivel: admin.nivel,
      mudar_senha: admin.mudar_senha 
    });
  } catch (error) {
    res.status(500).json({ erro: "Erro no servidor." });
  }
});

// Rota de atualização de senha
router.put('/auth/atualizar-senha', verificarToken, async (req: any, res: Response) => {
  try {
    const { novaSenha } = req.body;
    const userId = req.usuarioLogado.id;

    if (!senhaForteRegex.test(novaSenha)) {
      return res.status(400).json({ 
        erro: "Senha fraca! Use pelo menos 6 caracteres, uma letra maiúscula, um número e um caractere especial." 
      });
    }

    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(novaSenha, salt);

    await prisma.admins.update({
      where: { id: Number(userId) },
      data: {
        senha: senhaHash,
        mudar_senha: false
      }
    });

    res.json({ mensagem: "Senha atualizada com sucesso!" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao atualizar senha." });
  }
});

export default router;
