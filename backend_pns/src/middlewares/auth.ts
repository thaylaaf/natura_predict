import jwt from 'jsonwebtoken';

export const verificarToken = (req: any, res: any, next: any) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ erro: "Acesso negado. Faça login primeiro." });
  }

  try {
    const dadosVerificados = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    req.usuarioLogado = dadosVerificados; 
    next();
  } catch (err) {
    res.status(403).json({ erro: "Token inválido ou expirado." });
  }
};
