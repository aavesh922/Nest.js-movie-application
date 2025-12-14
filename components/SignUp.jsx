'use client';

import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import '@/styles/Signup.css';

function SignUp() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm();

    const messageRef = useRef(null);
    const router = useRouter();

    const sendSignupForm = (data) => {
        const existingUsers = JSON.parse(localStorage.getItem('Registrations')) || [];

        const newUser = {
            Name: data.name,
            Mobile: data.number,
            Email: data.email,
            Password: data.password,
        };

        const userExists = existingUsers.some(user => user.Email === newUser.Email || user.Mobile === newUser.Mobile);

        if (userExists) {
            messageRef.current.innerText = 'User Already Exists With given Email or mobile Please Login.';
            messageRef.current.style.color = 'red';
        } else {
            existingUsers.push(newUser);
            localStorage.setItem('Registrations', JSON.stringify(existingUsers));
            messageRef.current.innerText = 'Registration Done, Now you can Login';
            messageRef.current.style.color = 'green';
            reset();
            router.push('/login');
        }
    };

    return (
        <div className="signup-container">
            <form onSubmit={handleSubmit(sendSignupForm)}>
                <h3>Sign Up</h3>
                <h5 ref={messageRef} style={{ textAlign: 'center' }}></h5>

                <input
                    type="text"
                    placeholder="Enter your full name"
                    {...register('name', {
                        required: 'Name is required',
                        minLength: { value: 3, message: 'Name must be at least 3 characters' }
                    })}
                />
                {errors.name && <p className="error-message" style={{ color: 'red' }}>{errors.name.message}</p>}

                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                    })}
                />
                {errors.email && <p className="error-message" style={{ color: 'red' }}>{errors.email.message}</p>}

                <input
                    type="tel"
                    placeholder="Enter your number"
                    {...register('number', {
                        required: 'Mobile number is required',
                        pattern: { value: /^[6-9][0-9]{9}$/, message: 'Invalid phone number' }
                    })}
                />
                {errors.number && <p className="error-message" style={{ color: 'red' }}>{errors.number.message}</p>}

                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register('password', {
                        required: 'Password is required',
                        minLength: { value: 6, message: 'Password must be at least 6 characters' }
                    })}
                />
                {errors.password && <p className="error-message" style={{ color: 'red' }}>{errors.password.message}</p>}

                <button type="submit">Register</button>
                <button type="button" onClick={() => router.push('/login')}>Login</button>
            </form>
        </div>
    );
}

export default SignUp;
