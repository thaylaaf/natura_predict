import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { verificarToken } from '../middlewares/auth';

const router = Router();

// --- ROTAS ADMINISTRATIVAS DE SUBSTÂNCIAS ---

// Cadastro de substâncias
router.post('/substances', verificarToken, async (req: any, res: Response) => {
  try {
    const data = req.body;
    const nova = await prisma.substances.create({ data });
    res.status(201).json(nova);
  } catch (error) {
    res.status(400).json({ erro: 'Erro ao cadastrar substância.' });
  }
});

// Atualização dos dados da substância 
router.put('/substances/:id', verificarToken, async (req: any, res: Response) => {
  try {
    const atualizada = await prisma.substances.update({
      where: { id: Number(req.params.id) },
      data: req.body
    });
    res.json(atualizada);
  } catch (error) {
    res.status(400).json({ erro: "Erro ao atualizar." });
  }
});

// Remover substância
router.delete('/substances/:id', verificarToken, async (req: any, res: Response) => {
  try {
    await prisma.substances.delete({ where: { id: Number(req.params.id) } });
    res.json({ mensagem: "Removida!" });
  } catch (error) {
    res.status(400).json({ erro: "Erro ao remover." });
  }
});

// --- ROTAS PÚBLICAS DE SUBSTÂNCIAS ---

// Rota de pesquisa com sugestões
router.get('/public/substances/suggestions', async (req: Request, res: Response) => {
  try {
    const { termo } = req.query;

    if (!termo) {
      return res.json([]);
    }

    const busca = String(termo).trim();
    if (busca.length === 0) {
      return res.json([]);
    }

    const resultados = await prisma.substances.findMany({
      where: {
        OR: [
          { nome: { contains: busca, mode: 'insensitive' } },
          { nome_quimico: { contains: busca, mode: 'insensitive' } },
          { formula_molecular: { contains: busca, mode: 'insensitive' } },
          { smile: { contains: busca, mode: 'insensitive' } },
          { propriedades_fisico_quimicas: { contains: busca, mode: 'insensitive' } },
          { atividade_biologica: { contains: busca, mode: 'insensitive' } },
          { origem: { contains: busca, mode: 'insensitive' } },
          { uso_tradicional: { contains: busca, mode: 'insensitive' } },
        ]
      },
      select: {
        id: true,
        nome: true,
        origem: true,
        propriedades_fisico_quimicas: true 
      },
      take: 10
    });

    res.json(resultados);
  } catch (error) {
    console.error("Erro na busca:", error);
    res.status(500).json({ erro: "Erro ao realizar busca." });
  }
});

// Exibir características de uma substância específica
router.get('/public/substances/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const substancia = await prisma.substances.findUnique({
      where: { id: Number(id) }
    });

    if (!substancia) {
      return res.status(404).json({ erro: "Substância não encontrada." });
    }

    res.json(substancia);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar detalhes." });
  }
});

// Exibir catálogo geral de todas as substâncias do banco
router.get('/public/substances', async (req: Request, res: Response) => {
  try {
    const todas = await prisma.substances.findMany({
      orderBy: { nome: 'asc' } 
    });
    res.json(todas);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar PNs." });
  }
});

export default router;
