import { useState } from "react";
import Login from "./Login";
import Alunos from "./Alunos";
function App() {
const [logado, setLogado] = useState(false);
if (!logado) {
return <Login onLogin={() => setLogado(true)} />;
}
return <Alunos />;
}
export default App;