// components/StatisticsCard.tsx
import React, { memo } from 'react';
import { Card, CardContent, Typography, Box, Skeleton } from '@mui/material';

interface Props {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  loading?: boolean;
}

export const StatisticsCard = memo(function StatisticsCard({ label, value, icon, color, loading }: Props) {
  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        transition: 'box-shadow 0.2s, transform 0.2s',
        '&:hover': {
          boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            {loading ? (
              <>
                <Skeleton variant="text" width={80} height={20} />
                <Skeleton variant="text" width={50} height={40} />
              </>
            ) : (
              <>
                <Typography variant="body2" color="text.secondary" fontWeight={500} sx={{ mb: 0.5 }}>
                  {label}
                </Typography>
                <Typography variant="h4" fontWeight={800} sx={{ color, fontFamily: '"Syne", sans-serif' }}>
                  {value}
                </Typography>
              </>
            )}
          </Box>
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: `${color}18`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
});
