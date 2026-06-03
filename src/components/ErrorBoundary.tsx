// components/ErrorBoundary.tsx
import React, { Component, ReactNode, ErrorInfo } from 'react';
import { Box, Typography, Button, Alert } from '@mui/material';
import BugReportIcon from '@mui/icons-material/BugReport';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log to console; async Log() call avoided in lifecycle
    console.error('[ErrorBoundary] Runtime error caught:', error, errorInfo);
    // Fire-and-forget log
    try {
      fetch('/api/log-error', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stack: 'frontend',
          level: 'fatal',
          package: 'component',
          message: `ErrorBoundary: ${error.message} | ${errorInfo.componentStack?.slice(0, 200)}`,
        }),
      }).catch(() => {});
    } catch {}
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
            p: 4,
            textAlign: 'center',
          }}
        >
          <BugReportIcon sx={{ fontSize: 80, color: 'error.light', mb: 2 }} />
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Oops! Something went wrong.
          </Typography>
          <Alert severity="error" sx={{ mb: 3, maxWidth: 480 }}>
            {this.state.error?.message ?? 'An unexpected error occurred.'}
          </Alert>
          <Button variant="contained" onClick={this.handleReset}>
            Try Again
          </Button>
        </Box>
      );
    }
    return this.props.children;
  }
}
