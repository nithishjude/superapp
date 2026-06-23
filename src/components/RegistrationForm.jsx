import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';

const validate = (fields) => {
  const errors = {};
  if (!fields.name || !/^[a-zA-Z ]{2,}$/.test(fields.name.trim())) {
    errors.name = 'Name must be at least 2 characters (letters and spaces only)';
  }
  if (!fields.username || !/^[a-zA-Z0-9]{3,20}$/.test(fields.username)) {
    errors.username = 'Username must be 3–20 alphanumeric characters (no spaces)';
  }
  if (!fields.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Please enter a valid email address';
  }
  if (!fields.mobile || !/^\d{10}$/.test(fields.mobile)) {
    errors.mobile = 'Mobile number must be exactly 10 digits';
  }
  return errors;
};

const FieldWrapper = ({ label, id, children, error, isValid }) => (
  <div style={{ marginBottom: '20px' }}>
    <label
      htmlFor={id}
      style={{
        display: 'block',
        marginBottom: '6px',
        fontSize: '0.875rem',
        fontWeight: 500,
        color: '#94A3B8',
      }}
    >
      {label}
    </label>
    <div style={{ position: 'relative' }}>
      {children}
      {isValid && (
        <span
          style={{
            position: 'absolute',
            right: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#10B981',
            fontSize: '1.1rem',
            fontWeight: 700,
          }}
          aria-label="Valid"
        >
          ✓
        </span>
      )}
    </div>
    {error && (
      <p
        style={{
          marginTop: '6px',
          fontSize: '0.8rem',
          color: '#F43F5E',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}
        role="alert"
      >
        ⚠ {error}
      </p>
    )}
  </div>
);

const RegistrationForm = () => {
  const navigate = useNavigate();
  const registerUser = useStore((s) => s.registerUser);
  const registeredUsers = useStore((s) => s.registeredUsers);

  const [fields, setFields] = useState({ name: '', username: '', email: '', mobile: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...fields, [name]: value };
    setFields(updated);
    if (submitted) {
      const newErrors = validate(updated);
      setErrors(newErrors);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    const newErrors = validate(fields);
    setErrors(newErrors);
  };

  const isFieldValid = (name) => touched[name] && !errors[name] && fields[name];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const newErrors = validate(fields);

    // Custom check for existing username
    const usernameExists = registeredUsers.some(
      (u) => u.username.toLowerCase() === fields.username.trim().toLowerCase()
    );
    if (usernameExists) {
      newErrors.username = 'Username is already taken';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      registerUser({
        name: fields.name.trim(),
        username: fields.username.trim(),
        email: fields.email.trim(),
        mobile: fields.mobile.trim(),
      });
      navigate('/categories');
    }
  };

  const inputStyle = (name) => ({
    ...(errors[name] ? { borderColor: '#F43F5E', boxShadow: '0 0 0 3px rgba(244, 63, 94, 0.15)' } : {}),
    ...(isFieldValid(name) ? { borderColor: '#10B981', paddingRight: '40px' } : {}),
  });

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Registration form">
      <FieldWrapper label="Full Name" id="name" error={errors.name} isValid={isFieldValid('name')}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="e.g. Priya Sharma"
          className="input-base"
          style={inputStyle('name')}
          value={fields.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby={errors.name ? 'name-error' : undefined}
          aria-invalid={!!errors.name}
        />
      </FieldWrapper>

      <FieldWrapper label="Username" id="username" error={errors.username} isValid={isFieldValid('username')}>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="e.g. priya123"
          className="input-base"
          style={inputStyle('username')}
          value={fields.username}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!errors.username}
        />
      </FieldWrapper>

      <FieldWrapper label="Email Address" id="email" error={errors.email} isValid={isFieldValid('email')}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="e.g. priya@example.com"
          className="input-base"
          style={inputStyle('email')}
          value={fields.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!errors.email}
        />
      </FieldWrapper>

      <FieldWrapper label="Mobile Number" id="mobile" error={errors.mobile} isValid={isFieldValid('mobile')}>
        <input
          id="mobile"
          name="mobile"
          type="tel"
          autoComplete="tel"
          placeholder="10-digit number"
          className="input-base"
          style={inputStyle('mobile')}
          value={fields.mobile}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={10}
          aria-invalid={!!errors.mobile}
        />
      </FieldWrapper>

      <button
        type="submit"
        className="btn-primary"
        style={{ width: '100%', marginTop: '8px' }}
        id="register-submit-btn"
      >
        Get Started →
      </button>
    </form>
  );
};

export default RegistrationForm;
