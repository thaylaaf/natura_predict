
# Natura Predict

Sistema de previsão e gerenciamento de dados.

## 1. Sobre o projeto

O Natura Predict é uma aplicação que utiliza PostgreSQL para armazenamento e gerenciamento de informações.

### Funcionamento local

Nesta configuração, cada computador possui sua própria instalação da aplicação e seu próprio banco de dados PostgreSQL, executado por meio do Docker.

Isso significa que:

- Cada máquina possui um banco de dados independente.
- Os dados cadastrados em um computador ficam armazenados localmente.
- As informações não são compartilhadas automaticamente entre diferentes máquinas.
- Cada instalação deve realizar sua própria configuração inicial e carga de dados.

---

## 2. Pré-requisitos

Antes de iniciar a instalação, verifique se o computador possui os seguintes programas:

- [Git](https://git-scm.com/downloads) – para clonar e atualizar o repositório.
- [Node.js](https://nodejs.org/) – para executar a aplicação.
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) – para executar os serviços em containers.
- Navegador de internet – para acessar a aplicação e o pgAdmin.

Certifique-se de que o Docker Desktop esteja instalado e em execução.

---

## 3. Instalação do projeto

### Parte 1 – Clonar e preparar o repositório

**1.** Crie uma pasta no computador onde deseja armazenar o projeto.

**2.** Abra o terminal dentro dessa pasta.

**3.** Verifique se o Git está instalado:

```bash
git --version
```

Caso não esteja instalado, faça a instalação pelo site oficial.

**4.** Verifique se o Docker está instalado:

```bash
docker --version
```

Caso não esteja instalado, faça a instalação do Docker Desktop.

**5.** Clone o repositório:

```bash
git clone LINK_DO_REPOSITORIO
```

**6.** Entre na pasta do projeto:

```bash
cd natura_predict
```

**7.** Instale as dependências da aplicação:

```bash
npm run install:all
```

**8.** Aguarde a instalação e verifique se os arquivos e dependências foram instalados corretamente.

**9.** Inicie os containers do Docker:

```bash
docker compose up -d
```

**10.** Verifique se os containers estão em execução:

```bash
docker ps
```

Os serviços configurados no Docker Compose deverão aparecer na listagem.

---

### Parte 2 – Configuração do banco de dados

Nesta etapa, será realizado o acesso ao PostgreSQL local por meio do pgAdmin.

#### 2.1. Acessar o pgAdmin

Abra o navegador e acesse:

```text
http://localhost:5050
```

Utilize as credenciais:

| Campo | Informação |
|---|---|
| E-mail | admin@admin.com |
| Senha | admin |

#### 2.2. Registrar o servidor PostgreSQL

No pgAdmin:

1. Clique com o botão direito em **Servers**.
2. Selecione **Register → Server**.
3. Na aba **General**, informe:

| Campo | Valor |
|---|---|
| Name | natura_predict |

4. Na aba **Connection**, informe:

| Campo | Valor |
|---|---|
| Host name/address | db |
| Username | postgres |
| Password | postgres |

5. Salve a configuração.

O servidor deverá aparecer na lista do pgAdmin.

#### 2.3. Configurar as variáveis de ambiente

**1.** Acesse a pasta do backend:

```text
backend_pns
```

**2.** Localize o arquivo de configuração de ambiente (`.env`).

Caso exista um arquivo de exemplo, como `.env.example`, faça uma cópia e renomeie para `.env`.

**3.** Abra o arquivo utilizando um editor de texto.

**4.** Localize as configurações de conexão com o banco de dados e do JWT Secret.

**5.** Confira se a URL de conexão corresponde à configuração do PostgreSQL executado pelo Docker.

Exemplo de JWT Secret:

```env
JWT_SECRET="natura_predict@303324_"
```

**6.** Salve o arquivo.

> **Importante:** não compartilhe o arquivo `.env`, pois ele contém configurações e informações sensíveis da aplicação.

---

### Parte 3 – Criar o primeiro administrador

Após configurar o banco de dados, será necessário executar os comandos responsáveis pela geração do Prisma Client e pela carga inicial dos dados.

**1.** No terminal, estando na pasta principal do projeto, entre na pasta do backend:

```bash
cd backend_pns
```

**2.** Gere o Prisma Client:

```bash
npx prisma generate
```

**3.** Execute o seed para cadastrar os dados iniciais:

```bash
npx prisma db seed
```

#### 3.1. Verificar o cadastro do administrador

Abra o pgAdmin e acesse o banco de dados.

No Query Tool, execute:

```sql
SELECT * FROM admins;
```

Verifique se o usuário administrador foi criado corretamente.

> **Atenção:** o seed deve ser executado durante a configuração inicial do banco. Não é necessário executá-lo novamente sempre que a aplicação for iniciada.

---

### Parte 4 – Executar a aplicação

Após concluir as configurações anteriores:

**1.** Volte para a pasta principal do projeto:

```bash
cd ..
```

**2.** Execute a aplicação em modo de desenvolvimento:

```bash
npm run dev
```

Aguarde a inicialização dos serviços e verifique no terminal o endereço disponibilizado pela aplicação.

---

## 4. Primeiro acesso ao sistema

Utilize as credenciais iniciais do administrador:

| Campo | Credencial |
|---|---|
| E-mail | admin@natura.predict |
| Senha | Admin@123 |

> **Recomendação de segurança:** altere a senha padrão após o primeiro acesso.

---

## 5. Como iniciar o projeto novamente

Caso o computador seja desligado ou os containers do Docker sejam interrompidos, siga os passos abaixo para executar novamente a aplicação.

**1.** Abra o terminal na pasta principal do projeto (`natura_predict`).

**2.** Inicie os containers:

```bash
docker compose up -d
```

**3.** Verifique se os containers estão ativos:

```bash
docker ps
```

**4.** Execute a aplicação:

```bash
npm run dev
```

Aguarde a inicialização.

**Observações:**

- Não é necessário repetir a instalação das dependências.
- Não é necessário cadastrar novamente o administrador.
- Não é necessário executar novamente o Prisma Seed.
- Os dados cadastrados permanecem armazenados no volume do PostgreSQL, desde que ele não seja removido.

Caso queira consultar o banco de dados, acesse o pgAdmin:

```text
http://localhost:5050
```

---

## 6. Como atualizar o projeto

Sempre que houver alterações no código disponibilizadas no repositório, será necessário atualizar os arquivos da máquina.

**1.** Abra o terminal na pasta principal do projeto:

```bash
cd natura_predict
```

**2.** Consulte as atualizações disponíveis:

```bash
git fetch
```

**3.** Baixe as alterações do repositório:

```bash
git pull
```

**4.** Caso tenham sido adicionadas ou modificadas dependências, execute:

```bash
npm run install:all
```

**5.** Inicie os containers:

```bash
docker compose up -d
```

**6.** Caso a atualização envolva alterações no banco de dados, execute as migrações indicadas pelos responsáveis pelo desenvolvimento.

**7.** Execute a aplicação:

```bash
npm run dev
```

> **Importante:** nem toda atualização exige reinstalação das dependências ou alterações no banco de dados. Siga as instruções específicas de cada atualização.

---

## 7. Comandos úteis

| Comando | Finalidade |
|---|---|
| `git --version` | Verificar a instalação do Git |
| `docker --version` | Verificar a instalação do Docker |
| `docker ps` | Listar containers em execução |
| `docker compose up -d` | Iniciar os containers |
| `docker compose down` | Parar e remover os containers, preservando volumes nomeados por padrão |
| `npm run install:all` | Instalar as dependências do projeto |
| `npx prisma generate` | Gerar o Prisma Client |
| `npx prisma db seed` | Executar a carga inicial de dados |
| `npm run dev` | Executar a aplicação |
| `git fetch` | Consultar atualizações do repositório |
| `git pull` | Baixar as atualizações do repositório |

---

## 8. Cuidados importantes

- Cada computador possui seu próprio banco de dados independente.
- Não execute o Prisma Seed repetidamente sem necessidade, pois isso pode gerar duplicidade de registros.
- Não compartilhe arquivos `.env`, senhas ou chaves secretas.
- Faça backups periódicos do banco de dados para evitar perda de informações.
- Não utilize comandos que removam volumes do Docker sem verificar previamente se há dados importantes armazenados.
- O Docker deve permanecer em execução enquanto a aplicação depender dos containers locais.

---

## 9. Tecnologias utilizadas

- Node.js
- PostgreSQL
- Prisma ORM
- Docker
- pgAdmin
- Git
