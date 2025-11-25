# To-do-list
trabalho de final de semestre uninove
###1. Sobre o Projeto
Nome do projeto: Lista de Tarefas (To-Do List) Autenticada
Resumo : Este projeto consiste no desenvolvimento de uma aplicação web completa para gerenciamento de tarefas pessoais. O objetivo é permitir que o usuário crie, visualize, edite e remova seus itens de lista (o famoso To-Do List), com a funcionalidade essencial de marcar tarefas como concluídas. A aplicação é construída com o ecossistema Spring Boot, implementando persistência de dados no MySQL e garantindo que o acesso ao CRUD de tarefas seja exclusivo para usuários autenticados. Utilizamos Spring Security para o controle de acesso e Thymeleaf para a renderização do frontend, seguindo uma arquitetura de camadas bem definida.
Escopo mínimo: CRUD completo da entidade Tarefa, implementação de Login e Logout, definição de perfis de acesso (USER e ADMIN), área restrita para gestão das tarefas, e exposição de uma API REST para o recurso principal.
2. Tecnologias
O projeto utiliza o seguinte stack tecnológico:
Backend: Java 17+, Spring Boot, Spring Web, Spring Data JPA, Spring Security, Validation.
Frontend: Thymeleaf (para renderização), HTML/CSS/JavaScript (para a interface e interações).
Banco de Dados: MySQL 8+.
Gerenciamento de Dependências: Maven.
3. Arquitetura (resumo)
A aplicação segue o padrão de arquitetura em 3 camadas, focado na separação de responsabilidades.
Camadas: A comunicação flui de Controller (responsável por receber requisições web e API) → Service (onde reside a lógica de negócio, como validação e regras de CRUD) → Repository (que interage diretamente com o banco de dados via JPA).
Segurança simples: Utilizamos o Spring Security para autenticação por formulário (/login). Os usuários possuem perfis distintos (USER e ADMIN) para restringir o acesso a certas áreas.
Banco relacional (MySQL) com JPA: O mapeamento Objeto-Relacional é feito com Spring Data JPA, utilizando o MySQL como base de dados.
4. Requisitos de Ambiente
Para rodar o projeto localmente, você precisará ter instalado:
JDK 17+
Maven 3.8+
MySQL 8+
