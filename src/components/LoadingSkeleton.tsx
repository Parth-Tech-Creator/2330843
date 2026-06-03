// components/LoadingSkeleton.tsx
import React, { memo } from 'react';
import { Box, Skeleton, Card, CardContent } from '@mui/material';

interface Props {
  count?: number;
  variant?: 'card' | 'dashboard' | 'detail';
}

export const LoadingSkeleton = memo(function LoadingSkeleton({ count = 5, variant = 'card' }: Props) {
  if (variant === 'detail') {
    return (
      <Box sx={{ p: 3 }}>
        <Skeleton variant="text" width={200} height={32} sx={{ mb: 2 }} />
        <Skeleton variant="rounded" width={120} height={32} sx={{ mb: 3 }} />
        <Skeleton variant="text" width="80%" height={24} />
        <Skeleton variant="text" width="60%" height={24} sx={{ mb: 2 }} />
        <Skeleton variant="rounded" height={60} />
      </Box>
    );
  }

  if (variant === 'dashboard') {
    return (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 2, mb: 4 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Card key={i} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Skeleton variant="text" width="70%" height={20} />
              <Skeleton variant="text" width="40%" height={40} />
            </CardContent>
          </Card>
        ))}
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2.5 }}>
          <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="rounded" width={90} height={24} sx={{ mb: 1 }} />
                <Skeleton variant="text" width="75%" height={22} />
                <Skeleton variant="text" width="40%" height={18} />
              </Box>
              <Skeleton variant="rounded" width={55} height={20} />
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
});
