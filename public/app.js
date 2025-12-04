// Importa as funções necessárias do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Sua configuração exata do Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAGnKahL2ZV4imXoSN2YDa0hsRZZVM2mFY",
    authDomain: "applogin-93a6b.firebaseapp.com",
    projectId: "applogin-93a6b",
    storageBucket: "applogin-93a6b.firebasestorage.app",
    messagingSenderId: "341555095890",
    appId: "1:341555095890:web:c450c3523c840bb75b328b",
    measurementId: "G-BYSTCH821C"
};

// Inicializa o Firebase e o serviço de Autenticação
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// 1. FUNÇÃO PARA EXIBIR MENSAGENS NO HTML
// Requer que você tenha adicionado: <div id="message-container" class="mb-3"></div>
function showMessage(message, isError = false, redirectUrl = null) {
    const container = document.getElementById('message-container');
    if (!container) return; 

    const alertClass = isError ? 'alert-danger' : 'alert-success';
    
    container.innerHTML = `
        <div class="alert ${alertClass} text-center" role="alert">
            ${message}
        </div>
    `;

    // Redirecionar após 3 segundos, se um URL for fornecido
    if (redirectUrl) {
        setTimeout(() => {
            window.location.href = redirectUrl;
        }, 3000);
    } else {
         // Limpar a mensagem após 5 segundos
         setTimeout(() => {
            container.innerHTML = '';
        }, 5000);
    }
}


// 2. LÓGICA DE CADASTRO (Se estiver no cadastro.html)
const formCadastro = document.getElementById('form-cadastro');
if (formCadastro) {
    formCadastro.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('emailCadastro').value;
        const passwordInput = document.getElementById('passwordCadastro').value;

        createUserWithEmailAndPassword(auth, emailInput, passwordInput)
            .then((userCredential) => {
                // SUCESSO NO CADASTRO
                showMessage("Cadastro efetuado com sucesso! Redirecionando para o login...", false, 'index.html');
            })
            .catch((error) => {
                // TRATAMENTO DE ERRO
                const errorCode = error.code;
                let userMessage = "Ocorreu um erro no cadastro. Tente novamente.";

                if (errorCode === 'auth/email-already-in-use') {
                    userMessage = "Este email já está cadastrado. Por favor, faça login.";
                } else if (errorCode === 'auth/weak-password') {
                    userMessage = "A senha deve ter no mínimo 6 caracteres.";
                } else if (errorCode === 'auth/invalid-email') {
                    userMessage = "Formato de email inválido.";
                }
                
                showMessage(userMessage, true);
            });
    });
}


// 3. LÓGICA DE LOGIN (Se estiver no index.html)
const formLogin = document.getElementById('form-login');
if (formLogin) {
    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('emailLogin').value;
        const passwordInput = document.getElementById('passwordLogin').value;

        signInWithEmailAndPassword(auth, emailInput, passwordInput)
            .then((userCredential) => {
                // SUCESSO NO LOGIN
                // Redireciona para a página principal (que você pode criar, ex: home.html)
                showMessage("Você foi logado com sucesso! Redirecionando...", false, 'home.html'); 
            })
            .catch((error) => {
                // TRATAMENTO DE ERRO
                const errorCode = error.code;
                let userMessage = "Ocorreu um erro. Verifique seu email e senha.";

                // Este erro cobre email/senha incorretos ou usuário não encontrado
                if (errorCode === 'auth/invalid-credential' || errorCode === 'auth/user-not-found' || errorCode === 'auth/wrong-password') {
                     userMessage = "Email ou senha incorretos. Por favor, verifique suas credenciais.";
                } else if (errorCode === 'auth/invalid-email') {
                    userMessage = "Formato de email inválido.";
                }
                
                showMessage(userMessage, true);
            });
    });
}