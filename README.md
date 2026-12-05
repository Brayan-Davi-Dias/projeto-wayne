# Wayne Enterprises — Sistema de Segurança (TCC)

Sistema web em Flask para controle de acesso interno de uma empresa
fictícia (Wayne Enterprises). Projeto de estudo / TCC do curso de
Análise e Desenvolvimento de Sistemas (Anhanguera), de Brayan Davi.

> **Projeto demonstrativo.** A Wayne Enterprises não é uma empresa
> real. Os usuários, áreas, câmeras e recursos são fictícios.

## O que o sistema faz

- **Login com 4 níveis de acesso:** operador, funcionário, gerente e admin
- **Bloqueio após 5 tentativas** de login por 15 minutos (por IP)
- **Sessões de 8 horas**, com cookies HttpOnly
- **Dashboard** com métricas, alertas, acessos recentes, frota e inventário
- **CRUD completo** (API + telas) de usuários, áreas, recursos e câmeras
- **Controle de acesso por área:** cada área exige um nível mínimo
- **Logs** de login e de acesso às áreas
- **Alertas** com criação e resolução por nível

## Tecnologias

Python 3.12, Flask 3.1, SQLite, HTML/CSS/JavaScript (sem framework de front).

## Estrutura

```text
app.py                # Flask: config, serviços, rotas e APIs
requirements.txt      # dependências com versão fixa
Procfile              # comando do Render/gunicorn
.env.example          # variáveis de ambiente (copie para .env)
templates/            # páginas Jinja2 (login, dashboard, áreas, câmeras...)
static/css/           # corp.css, dashboard.css, edit.css, style.css
static/js/            # dashboard.js, dashboard_controller.js, áreas, câmeras...
```

O banco `database.db` é criado sozinho na primeira execução
(`init_db()` roda na importação do app e no `__main__`), com tabelas
e dados de demonstração. Ele não vai para o GitHub (está no
`.gitignore`).

## Como rodar localmente

```bash
python -m venv .venv
source .venv/bin/activate        # no Windows: .venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env             # opcional — preencha SECRET_KEY e PASSWORD_SALT
python app.py                    # abre em http://127.0.0.1:5000
```

Em produção (Render), configure as variáveis `SECRET_KEY` e
`PASSWORD_SALT` no painel e use o comando `gunicorn app:app`.
A rota `GET /health` responde `{"status": "ok"}` para o health check.

## Contas de demonstração

Senhas públicas e fictícias, só para testar localmente. Troque com
as variáveis `WAYNE_SENHA_<USUARIO>` (ex.: `WAYNE_SENHA_ADM`).

| Usuário | Senha | Nível | Nome |
|---|---|---|---|
| bruce | batman | admin | Bruce Wayne |
| WI-00123 | batman | admin | Bruce Wayne |
| alfred | pennyworth | admin | Alfred Pennyworth |
| adm | adm1234 | admin | Administrador |
| gordon | gcpd1234 | gerente | James Gordon |
| lucius | fox1234 | gerente | Lucius Fox |
| robin | robin123 | funcionário | Dick Grayson |
| barbara | oracle123 | funcionário | Barbara Gordon |
| seguranca1 | seg1234 | operador | Agente Silva |

Na inicialização, as senhas de demonstração são sincronizadas com
o código atual: o hash de cada conta demo é atualizado para a senha
definida por `WAYNE_SENHA_*` (ou a padrão, se não houver variável).
Por isso, um banco antigo — como o `database.db` persistente do
Render, criado com outro salt — volta a aceitar `adm` / `adm1234`
após o redeploy, sem apagar nenhum outro dado. Atenção: se você
trocar a senha de uma conta demo dentro do app, ela volta para a
senha de demonstração no próximo reinício; para uma senha
personalizada permanente, use a variável de ambiente.

## Segurança — leia antes de expor

Este é um projeto de estudo, não um sistema de produção:

- As senhas são guardadas com **SHA-256 + salt fixo**. O algoritmo foi
  mantido para não invalidar o banco de demonstração, mas em produção
  o correto é **bcrypt ou argon2** com salt aleatório por senha.
- As contas de demonstração têm senhas públicas. Troque todas antes
  de expor o app (variáveis `WAYNE_SENHA_*`).
- A `SECRET_KEY` vem de variável de ambiente; sem ela, o Flask gera
  uma aleatória a cada reinício (as sessões não sobrevivem ao restart).
- O bloqueio de login é guardado em memória — com vários workers do
  gunicorn, cada um tem o seu próprio contador. Em produção, use
  Redis ou o banco para isso.

## O que foi corrigido nesta versão (dez/2026)

Em relação ao `projeto-wayne` original no GitHub:

1. **Páginas de erro criadas** (`403.html`, `404.html`, `500.html`).
   Antes elas não existiam: qualquer 404 virava erro 500, e o 500
   também falhava por falta de template.
2. **Login corrigido:** o JavaScript do login era carregado com o
   caminho errado (`static/js/script.js`) e dava 404 — agora é
   `js/script.js`. O logo ganhou um "W" de fallback quando a imagem
   `waner.png` não existe no repositório.
3. **Banco inicializado na importação:** antes o `init_db()` só rodava
   no `__main__`, então com gunicorn/Render o banco não era criado.
4. **Senhas de demonstração por variável de ambiente** e aviso no log
   quando as senhas padrão estão em uso.
5. **Dependências com versão fixa**, `.gitignore` (o `database.db`
   não vai mais para o GitHub), `.env.example`, `Procfile` e rota
   `/health`.
6. **Senhas demo sincronizadas na inicialização:** um banco antigo
   com hashes de outro salt fazia o login falhar com 401 mesmo após
   o redeploy. Agora o `init_db()` atualiza o hash das contas de
   demonstração para o hash atual (respeitando `WAYNE_SENHA_*`),
   sem apagar outros dados.
7. Este README.

## O outro repositório (`meu-projeto-final-`)

Não foi usado como base: é um protótipo bem menor, com a pasta de
templates escrita errada (`templetes/` em vez de `templates/`),
senha fixa no código (`adm` / `adm1234`), chave secreta fixa e sem
o template do dashboard. Uma versão limpa dele está na pasta
`../meu-projeto-final-limpo/`, só como referência.

## Estrutura do repositório (atenção)

O código que roda de verdade está na **raiz** do repositório
(`app.py`, `static/`, `templates/`). A pasta `app/` aninhada é uma
cópia antiga e não é usada pelo deploy — não edite só ela achando
que o site vai mudar. Para mexer no layout ou no CSS, altere os
arquivos da raiz.
