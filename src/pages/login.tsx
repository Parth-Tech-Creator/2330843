// pages/login.tsx
import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { useAuth } from '@/state/authContext';
import { useRouter } from 'next/router';
import { AuthCredentials } from '@/types';
import { Log } from '@/middleware/logger';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<AuthCredentials>({
    email: '',
    name: '',
    rollNo: '',
    accessCode: '',
    clientID: '',
    clientSecret: '',
  });

  const handleChange = (field: keyof AuthCredentials) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    await Log('frontend', 'info', 'page', 'Login form submitted');
    try {
      await login(form);
      router.push('/');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      setError(msg);
      await Log('frontend', 'error', 'page', `Login failed: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #e3f0ff 0%, #f8fafc 100%)',
        p: 2,
      }}
    >
      <Card
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 460,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 4,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1.5,
              }}
            >
              <SchoolIcon sx={{ color: '#fff', fontSize: 30 }} />
            </Box>
            <Typography variant="h5" fontWeight={800} sx={{ fontFamily: '"Syne", sans-serif' }}>
              Campus Notifications
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter your evaluation credentials to continue
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField label="Email" size="small" value={form.email} onChange={handleChange('email')} fullWidth required />
            <TextField label="Name" size="small" value={form.name} onChange={handleChange('name')} fullWidth required />
            <TextField label="Roll Number" size="small" value={form.rollNo} onChange={handleChange('rollNo')} fullWidth required />
            <TextField label="Access Code" size="small" value={form.accessCode} onChange={handleChange('accessCode')} fullWidth required />
            <TextField label="Client ID" size="small" value={form.clientID} onChange={handleChange('clientID')} fullWidth required />
            <TextField label="Client Secret" size="small" type="password" value={form.clientSecret} onChange={handleChange('clientSecret')} fullWidth required />

            <Button
              variant="contained"
              size="large"
              onClick={handleSubmit}
              disabled={loading}
              fullWidth
              sx={{ mt: 1, borderRadius: 2, py: 1.4, fontWeight: 700, fontSize: '1rem' }}
              aria-label="Sign in"
            >
              {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign In'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
