package br.com.senai.projeto.controller;
import br.com.senai.projeto.model.Login;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class LoginController {
    @PostMapping("/login")
    public boolean autenticar(@RequestBody Login login) {
        if (login.getUsuario().equals("Barreto") &&
                login.getSenha().equals("2202")) {
            return true;
        }
        return false;
    }
}