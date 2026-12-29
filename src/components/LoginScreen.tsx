import React, { useState } from 'react';
import CardFan from './CardFan';

interface LoginScreenProps {
    onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Contraseña predeterminada - puedes cambiarla
    const correctPassword = 'OHCARDS2024';

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === correctPassword) {
            localStorage.setItem('ohcards-authenticated', 'true');
            onLogin();
        } else {
            setError('La contraseña no es correcta. Verifícala e inténtalo de nuevo.');
            setPassword('');
        }
    };

    return (
        <main className="login">
            <div className="login-cards"><CardFan /></div>
            <form className="login-form" onSubmit={handleSubmit}>
                <h1>Sistema OH+</h1>
                <label htmlFor="password">Contraseña</label>
                <div className="password-row">
                    <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setError(''); }}
                        autoComplete="current-password"
                        autoCapitalize="none"
                        aria-describedby="login-error"
                        required
                    />
                    <button
                        type="button"
                        className="btn"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    >
                        {showPassword ? 'Ocultar' : 'Mostrar'}
                    </button>
                </div>
                <p id="login-error" className="error" aria-live="polite">{error}</p>
                <button type="submit" className="btn btn-primary">Ingresar</button>
            </form>
        </main>
    );
};

export default LoginScreen;
