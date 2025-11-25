async function toggleStatus(id) {
    try {
        // Endpoint que será mapeado no seu Spring Web Controller
        const url = `/app/tarefas/alternar/${id}`;

        // Opções da requisição POST
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
                // Em um projeto Spring Security real, você precisaria adicionar 
                // o cabeçalho CSRF (X-CSRF-TOKEN) aqui.
            },
        });

        if (response.ok) {
            // Recarrega a página para exibir o novo status (forma simples de atualização)
            window.location.reload();
        } else {
            console.error('Erro ao alternar o status da tarefa:', response.statusText);
            // Substituí 'alert' por uma mensagem no console, mas pode ser um modal customizado
            console.warn('Não foi possível alternar o status. Verifique o console para mais detalhes.');
        }
    } catch (error) {
        console.error('Erro de rede ou na requisição:', error);
        console.warn('Ocorreu um erro inesperado. Verifique a conexão.');
    }
}


/**
 * Deleta uma tarefa após confirmação do usuário usando uma requisição POST AJAX.
 * Assume-se que o endpoint '/app/tarefas/deletar/{id}' está configurado no Spring Controller.
 * @param {string} id O ID da tarefa a ser deletada.
 * @param {string} descricao A descrição da tarefa para exibição na confirmação.
 */
async function deleteTarefa(id, descricao) {
    // Usa o confirm nativo
    if (!confirm(`Tem certeza que deseja excluir a tarefa:\n"${descricao}"?`)) {
        return; // Usuário cancelou
    }

    try {
        // Endpoint que será mapeado no seu Spring Web Controller
        const url = `/app/tarefas/deletar/${id}`;

        // Usamos POST para deleção no Thymeleaf
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
                // CSRF token aqui
            },
        });

        if (response.ok) {
            // Recarrega a página para remover a tarefa da lista
            window.location.reload();
        } else {
            console.error('Erro ao deletar a tarefa:', response.statusText);
            console.warn('Não foi possível deletar a tarefa. Verifique o console para mais detalhes.');
        }
    } catch (error) {
        console.error('Erro de rede ou na requisição:', error);
        console.warn('Ocorreu um erro inesperado. Verifique a conexão.');
    }
}