document.addEventListener('DOMContentLoaded', () => {

    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    checkLoginStatus();

    function checkLoginStatus() {
    
        if (localStorage.getItem('isLoggedIn') === 'true') {
            window.location.href = 'index.html'; 
        }
    }
    
    
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const prenom = document.getElementById('prenom').value;
        const nom = document.getElementById('nom').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        if (prenom && nom && email && password) {
         
            localStorage.setItem('userAccount', JSON.stringify({ prenom, nom, email, password }));

           
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);

           
            window.location.href = 'index.html';
        } else {
            alert('Veuillez remplir tous les champs (Prénom, Nom, E-mail et Mot de Passe).');
        }
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        
        const storedAccount = JSON.parse(localStorage.getItem('userAccount'));

       
        if (storedAccount && storedAccount.email === email && storedAccount.password === password) {
            
            alert('Connexion réussie! Vos identifiants sont mémorisés.');
            
           
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);

            window.location.href = 'index.html';
        } else {
            alert('Erreur: Adresse e-mail ou Mot de Passe incorrect. Veuillez créer un compte si vous êtes un nouvel utilisateur.');
        }
    });
    
    
    window.logout = function() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        window.location.href = 'login.html'; 
    }
});
