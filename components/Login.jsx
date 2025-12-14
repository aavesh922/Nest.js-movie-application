'use client';

import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import '@/styles/Login.css';

function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const messageRef = useRef(null);
    const router = useRouter();

    const LoginToHome = (data) => {
        const registeredUsers = JSON.parse(localStorage.getItem('Registrations')) || [];

        const userFound = registeredUsers.find(
            (user) => user.Email === data.email && user.Password === data.password
        );

        if (userFound) {
            router.push('/movies');
        } else {
            messageRef.current.innerText = 'Invalid Login Credentials';
            messageRef.current.style.color = 'red';
        }
    };

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit(LoginToHome)}>
                <h3>Log In</h3>
                <h5 ref={messageRef} style={{ textAlign: 'center' }}></h5>

                <input
                    type="email"
                    placeholder="Enter your Email"
                    {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                    })}
                />
                {errors.email && <p className="error-message" style={{ color: 'red' }}>{errors.email.message}</p>}

                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register('password', {
                        required: 'Password is required',
                        minLength: { value: 6, message: 'Password must be at least 6 characters' }

                    })}
                />
                {errors.password && <p className="error-message" style={{ color: 'red' }}>{errors.password.message}</p>}

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;
