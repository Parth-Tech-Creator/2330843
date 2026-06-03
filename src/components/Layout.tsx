// components/Layout.tsx
import React, { memo, useState, ReactNode } from 'react';
import { Box, Toolbar } from '@mui/material';
import { Header } from './Header';
import { Sidebar, DRAWER_WIDTH } from './Sidebar';
import { ErrorBoundary } from './ErrorBoundary';

interface Props {
  title: string;
  children: ReactNode;
  onRefresh?: () => void;
}

export const Layout = memo(function Layout({ title, children, onRefresh }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Header
          title={title}
          onMenuToggle={() => setMobileOpen(true)}
          onRefresh={onRefresh}
        />
        <Toolbar />
        <Box sx={{ p: { xs: 2, sm: 3 }, flex: 1 }}>
          <ErrorBoundary>{children}</ErrorBoundary>
        </Box>
      </Box>
    </Box>
  );
});
