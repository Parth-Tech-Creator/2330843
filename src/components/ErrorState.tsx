// components/ErrorState.tsx
import React, { memo } from 'react';
import { Box, Typography, Button, Alert } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

interface Props {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = memo(function ErrorState({
  message = 'Something went wrong. Please try again.',
  onRetry,
}: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 8,
        px: 3,
        textAlign: 'center',
      }}
      role="alert"
    >
      <ErrorOutlineIcon sx={{ fontSize: 64, color: 'error.light', mb: 2 }} />
      <Alert severity="error" sx={{ mb: 2, maxWidth: 480 }}>
        {message}
      </Alert>
      {onRetry && (
        <Button variant="contained" color="primary" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </Box>
  );
});
