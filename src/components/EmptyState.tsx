// components/EmptyState.tsx
import React, { memo } from 'react';
import { Box, Typography, Button } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

interface Props {
  message?: string;
  subMessage?: string;
  onRetry?: () => void;
}

export const EmptyState = memo(function EmptyState({
  message = 'No notifications available.',
  subMessage,
  onRetry,
}: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 10,
        px: 3,
        textAlign: 'center',
      }}
      role="status"
      aria-label={message}
    >
      <InboxIcon sx={{ fontSize: 72, color: 'grey.300', mb: 2 }} />
      <Typography variant="h6" fontWeight={600} color="text.secondary" gutterBottom>
        {message}
      </Typography>
      {subMessage && (
        <Typography variant="body2" color="text.disabled" sx={{ mb: 2 }}>
          {subMessage}
        </Typography>
      )}
      {onRetry && (
        <Button variant="outlined" onClick={onRetry} sx={{ mt: 1 }}>
          Retry
        </Button>
      )}
    </Box>
  );
});
