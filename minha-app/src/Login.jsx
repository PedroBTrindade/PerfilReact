import { useState } from "react";
function Login({ onLogin }) {
const [usuario, setUsuario] = useState("");
const [senha, setSenha] = useState("");
const [erro, setErro] = useState("");
const autenticar = () => {
fetch("http://localhost:8080/api/login", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ usuario, senha })
})
.then(res => res.json())
.then(data => {
if (data === true) {
onLogin();
} else {
setErro("Usuário ou senha inválidos");
}
});
};
return (
<div>
<h2>Tela de Acesso</h2>
<input
type="text"
placeholder="Usuário"
onChange={(e) => setUsuario(e.target.value)}
/>
<br /><br />
<input
type="password"
placeholder="Senha"
onChange={(e) => setSenha(e.target.value)}
/>
<br /><br />
<button onClick={autenticar}>Entrar</button>
<p style={{ color: "red" }}>{erro}</p>
</div>
);
}
export default Login;