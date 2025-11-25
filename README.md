1. Requisitos: JDK 17+, Maven, MySQL.
2. Instalação e execução:
    
    • clonar o repositório
    
    • criar banco no MySQL
    
    • configurar `application.properties`
    
    • `mvn spring-boot:run`
    3. Usuários de teste: ADMIN: admin SENHA:senha
    Usúario: app_user SENHA:SUA_SENHA_FORTE;
4. Resumo das Rotas da Aplicação

Rotas Web (Thymeleaf - Exemplo)

Estas rotas são renderizadas pelo Thymeleaf (Server-Side Rendering) e gerenciam a interface do usuário.

Rota

Descrição

Acesso

/

Página inicial ou redirecionamento para login.

Pública

/login

Formulário de autenticação.

Pública

/app/tarefas

Listar todas as tarefas e acesso ao CRUD.

Autenticado (USER ou ADMIN)

/app/tarefas/nova

Formulário para criar uma nova tarefa.

Autenticado (USER ou ADMIN)

/admin

Painel administrativo (se implementado).

Apenas ADMIN

/logout

Encerra a sessão do usuário.

Pública

API REST (Exemplo)

A API REST é a interface para comunicação com o frontend via JavaScript (AJAX) ou para consumo por outras aplicações.

Base: /api/tarefas

Método HTTP

Rota

Descrição

Acesso

GET

/api/tarefas

Lista todas as tarefas do usuário logado.

Autenticado

GET

/api/tarefas/{id}

Detalhe de uma tarefa específica.

Autenticado

POST

/api/tarefas

Cria uma nova tarefa.

Autenticado

PUT

/api/tarefas/{id}

Atualiza uma tarefa existente (ex: marca como concluída).

Autenticado

DELETE

/api/tarefas/{id}

Remove uma tarefa.

Autenticado

5. Autores Eduardo Roberto Alcântara Filho 3024105330
Renan Zanchini 3024102550