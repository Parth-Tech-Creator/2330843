// components/PaginationBar.tsx
import React, { memo } from 'react';
import { Box, Pagination, Typography } from '@mui/material';

interface Props {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export const PaginationBar = memo(function PaginationBar({
  page,
  totalPages,
  total,
  limit,
  onPageChange,
}: Props) {
  const start = Math.min((page - 1) * limit + 1, total);
  const end = Math.min(page * limit, total);

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2,
        pt: 2,
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography variant="body2" color="text.secondary">
        Showing {start}–{end} of {total} notifications
      </Typography>
      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, p) => onPageChange(p)}
        color="primary"
        shape="rounded"
        aria-label="Notification pages"
      />
    </Box>
  );
});
