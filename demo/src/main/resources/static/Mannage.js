document.getElementById('btnSalvar').addEventListener('click', async () => {
    // 1. Mapeamento dos campos
    const campos = {
        nome: document.getElementById('nome'),
        cpf: document.getElementById('cpf'),
        telefone: document.getElementById('telefone'),
        email: document.getElementById('email'),
        cep: document.getElementById('cep')
    };

    // 2. Limpar bordas vermelhas e validar vazios
    let temErro = false;
    Object.values(campos).forEach(el => {
        if (el) {
            el.classList.remove('erro-input');
            if (el.value.trim() === "") {
                el.classList.add('erro-input');
                temErro = true;
            }
        }
    });

    const pf = document.getElementById('inp_pf');
    const pj = document.getElementById('inp_pj');
    
    // Verifica checkbox
    if (!pf.checked && !pj.checked) {
        alert("Selecione Pessoa Física ou Jurídica!");
        temErro = true;
    }

    if (temErro) {
        alert("Preencha todos os campos obrigatórios!");
        return;
    }

    // 3. Preparar dados
    const dados = {
        nome: campos.nome.value,
        cpf: campos.cpf.value,
        tipo: pf.checked ? 'PF' : 'PJ',
        telefone: campos.telefone.value,
        email: campos.email.value,
        cep: campos.cep.value
    };

    // 4. Enviar para o servidor
    try {
        // CORREÇÃO CRUCIAL: Apontando explicitamente para o endereço local do Spring Boot
        // Se o Java estiver rodando no PC do lado, mude 'localhost' pelo IP dele (Ex: 192.168.1.50)
        const response = await fetch('http://localhost:8080/cadastrar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        // CORREÇÃO DO POPUP: O alert() vem ANTES de resetar os campos para não travar
        if (response.ok) {
            alert('Sucesso: Cliente cadastrado!');
            
            // Limpar formulário com segurança individual
            Object.values(campos).forEach(el => { if (el) el.value = ""; });
            if (pf) pf.checked = false;
            if (pj) pj.checked = false;
        } else {
            alert('O servidor respondeu com erro. Código: ' + response.status);
        }
    } catch (error) {
        console.error('Erro de rede ou conexão:', error);
        alert('Erro ao conectar com o servidor. O Spring Boot está ligado?');
    }
});

// Lógica para alternar checkbox
document.getElementById('inp_pf').addEventListener('change', (e) => {
    if (e.target.checked) document.getElementById('inp_pj').checked = false;
});
document.getElementById('inp_pj').addEventListener('change', (e) => {
    if (e.target.checked) document.getElementById('inp_pf').checked = false;
});