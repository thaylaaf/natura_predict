import { Router, Response } from 'express';
import bcrypt from 'bcrypt';
import prisma from '../lib/prisma';
import { verificarToken } from '../middlewares/auth';

const router = Router();

// Listar todos os Administradores do sistema (superadmin)
router.get('/admins', verificarToken, async (req: any, res: Response) => {
  try {
    if (req.usuarioLogado.nivel !== 'super_administrador') {
      return res.status(403).json({ erro: "Acesso negado." });
    }

    const todosAdmins = await prisma.admins.findMany({
      select: { id: true, nome: true, email: true, nivel: true, mudar_senha: true, created_at: true }
    });
    res.json(todosAdmins);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar administradores." });
  }
});

// Cadastrar Novo Admin com Senha Genérica
router.post('/admins', verificarToken, async (req: any, res: Response) => {
  try {
    const { nome, email, nivel } = req.body;

    if (req.usuarioLogado.nivel !== 'super_administrador') {
      return res.status(403).json({ erro: "Acesso negado." });
    }

    const existe = await prisma.admins.findUnique({ where: { email } });
    if (existe) return res.status(400).json({ erro: "E-mail já cadastrado." });

    const senhaGenerica = "Mudar@123";
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senhaGenerica, salt);

    const novo = await prisma.admins.create({
      data: {
        nome,
        email,
        senha: senhaHash,
        nivel: nivel || "administrador",
        mudar_senha: true
      }
    });

    res.status(201).json({ 
      mensagem: "Admin cadastrado!", 
      senha_temporaria: senhaGenerica,
      id: novo.id 
    });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao cadastrar administrador." });
  }
});

// Deletar Admin
router.delete('/admins/:id', verificarToken, async (req: any, res: Response) => {
  try {
    if (req.usuarioLogado.nivel !== 'super_administrador') {
      return res.status(403).json({ erro: "Acesso negado." });
    }
    await prisma.admins.delete({ where: { id: Number(req.params.id) } });
    res.json({ mensagem: "Administrador removido!" });
  } catch (error) {
    res.status(400).json({ erro: "Erro ao remover administrador." });
  }
});

// Redefinir senha de um administrador para a padrão
router.put('/admins/:id/reset-password', verificarToken, async (req: any, res: Response) => {
  try {
    if (req.usuarioLogado.nivel !== 'super_administrador') {
      return res.status(403).json({ erro: "Acesso negado." });
    }

    const adminId = Number(req.params.id);
    const targetAdmin = await prisma.admins.findUnique({ where: { id: adminId } });
    if (!targetAdmin) {
      return res.status(404).json({ erro: "Administrador não encontrado." });
    }

    const senhaPadrao = "Mudar@123";
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senhaPadrao, salt);

    await prisma.admins.update({
      where: { id: adminId },
      data: {
        senha: senhaHash,
        mudar_senha: true
      }
    });

    res.json({ mensagem: "Senha redefinida com sucesso!" });
  } catch (error) {
    res.status(500).json({ erro: "Erro ao redefinir senha." });
  }
});

export default router;

