package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map; // Adicione este import
import java.util.HashMap; // Adicione este import

@RestController
@CrossOrigin(origins = "*") // 🌟 LIBERAÇÃO DE CORS: Permite que o JS leia a resposta de qualquer lugar
public class ClienteController {

    @Autowired
    private ClienteRepository clienteRepository;

    @PostMapping("/cadastrar")
    public ResponseEntity<Map<String, String>> cadastrarCliente(@RequestBody ClienteDTO dados) {
        Cliente cliente = new Cliente();
        
        cliente.setNome(dados.getNome());
        cliente.setCpf(dados.getCpf());
        cliente.setTipo(dados.getTipo());
        cliente.setTelefone(dados.getTelefone());
        cliente.setEmail(dados.getEmail());
        cliente.setCep(dados.getCep());

        // Salva no MySQL
        clienteRepository.save(cliente);

        System.out.println("Salvo no banco com sucesso: " + cliente.getNome());
        
        // 🌟 RETORNO COMO JSON: Cria um objeto estruturado {"mensagem": "Sucesso"}
        Map<String, String> resposta = new HashMap<>();
        resposta.put("mensagem", "Sucesso");
        
        return ResponseEntity.ok(resposta);
    }
}