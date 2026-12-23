'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { User, KeyRound, AlertCircle, ArrowLeft } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!username || !password) {
      setErrorMsg('Please enter your username/email and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, remember }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Invalid credentials.');
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: 'linear-gradient(155deg, #042524 0%, #073B3A 55%, #087E83 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="water-ambient" />

      <div
        style={{
          maxWidth: '440px',
          width: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: '26px',
          padding: '38px 32px',
          boxShadow: '0 30px 70px -15px rgba(4, 37, 36, 0.55)',
          border: '1px solid rgba(85, 214, 194, 0.3)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              width: '66px',
              height: '66px',
              margin: '0 auto 14px auto',
              borderRadius: '18px',
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
              boxShadow: 'var(--shadow-sm)',
              border: '1.5px solid rgba(8, 126, 131, 0.2)',
              padding: '5px',
            }}
          >
            <Image
              src="/images/logo.png"
              alt="Thendral Day Out"
              width={56}
              height={56}
              style={{ objectFit: 'contain', width: '100%', height: '100%' }}
            />
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.55rem',
              fontWeight: 700,
              color: 'var(--resort-deep)',
              lineHeight: 1.2,
              marginBottom: '4px',
            }}
          >
            Admin Management Portal
          </h1>
          <p
            style={{
              fontSize: '0.74rem',
              color: 'var(--resort-teal)',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            Thendral Day Out • Panpoli
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            style={{
              padding: '12px 14px',
              backgroundColor: 'var(--color-booked-bg)',
              color: '#8A2620',
              border: '1px solid rgba(184, 58, 50, 0.25)',
              borderRadius: '12px',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="admin-username"
              style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px', color: 'var(--resort-deep)' }}
            >
              Username or Email
            </label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '14px', top: '13px', color: 'var(--text-muted)' }}>
                <User size={18} />
              </div>
              <input
                id="admin-username"
                type="text"
                required
                placeholder="Enter username or email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="resort-input"
                style={{ paddingLeft: '42px' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label
              htmlFor="admin-password"
              style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px', color: 'var(--resort-deep)' }}
            >
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '14px', top: '13px', color: 'var(--text-muted)' }}>
                <KeyRound size={18} />
              </div>
              <input
                id="admin-password"
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="resort-input"
                style={{ paddingLeft: '42px' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', fontSize: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-secondary)', fontWeight: 500 }}>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: 'var(--resort-teal)' }}
              />
              <span>Remember this device</span>
            </label>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
            {loading ? 'Authenticating...' : 'Secure Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--border-light)', textAlign: 'center' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={14} />
            <span>Back to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
