import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import Icon from '../components/AppIcon';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('password');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleSubmit = async (e) => {
        e?.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(username, password);

        if (!result?.success) {
            setError(result?.message);
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="w-full max-w-md bg-card border border-border rounded-lg shadow-xl p-8">
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4">
                        <Icon name="ScanFace" size={32} className="text-primary" />
                    </div>
                    <h1 className="text-2xl font-bold text-foreground">
                        Welcome to CogniTrack
                    </h1>
                    <p className="text-muted-foreground text-sm mt-2">
                        Sign in to start tracking attendance with facial recognition
                    </p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e?.target?.value)}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e?.target?.value)}
                        required
                        error={error}
                    />

                    {error && (
                        <div className="text-sm text-destructive p-3 bg-destructive/10 border border-destructive/30 rounded-md">
                            <Icon name="AlertTriangle" size={16} className="inline mr-2" />
                            {error}
                        </div>
                    )}
                    
                    <Button
                        type="submit"
                        fullWidth
                        loading={loading}
                        iconName="LogIn"
                        iconPosition="right"
                        className="h-12 text-lg"
                    >
                        Sign In
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <Button variant="link" size="sm">
                        Forgot Password?
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Login;