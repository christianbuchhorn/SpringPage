package com.example.demo;

public class ClienteDTO {
    
    private String nome;
    private String cpf;
    private String tipo;
    private String telefone;
    private String email;
    private String cep;

    // --- GETTERS E SETTERS ---

    public String getNome() { 
        return nome; 
    }
    public void setNome(String nome) { 
        this.nome = nome; 
    }

    public String getCpf() { 
        return cpf; 
    }
    public void setCpf(String cpf) { 
        this.cpf = cpf; 
    }

    public String getTipo() { 
        return tipo; 
    }
    public void setTipo(String tipo) { 
        this.tipo = tipo; 
    }

    public String getTelefone() { 
        return telefone; 
    }
    public void setTelefone(String telefone) { 
        this.telefone = telefone; 
    }

    public String getEmail() { 
        return email; 
    }
    public void setEmail(String email) { 
        this.email = email; 
    }

    public String getCep() { 
        return cep; 
    }
    public void setCep(String cep) { 
        this.cep = cep; 
    }
}