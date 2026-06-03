// components/Header.tsx
import React, { memo } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  useTheme,
  useMediaQuery,
  Tooltip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import RefreshIcon from '@mui/icons-material/Refresh';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '@/state/authContext';
import { DRAWER_WIDTH } from './Sidebar';

interface Props {
  title: string;
  onMenuToggle?: () => void;
  onRefresh?: () => void;
}

export const Header = memo(function Header({ title, onMenuToggle, onRefresh }: Props) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { logout, isAuthenticated } = useAuth();

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
        ml: { md: `${DRAWER_WIDTH}px` },
        borderBottom: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.paper',
        color: 'text.primary',
      }}
    >
      <Toolbar>
        {isMobile && (
          <IconButton
            edge="start"
            onClick={onMenuToggle}
            sx={{ mr: 1 }}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        )}

        <Typography
          variant="h6"
          fontWeight={700}
          sx={{ flex: 1, fontFamily: '"Syne", sans-serif' }}
        >
          {title}
        </Typography>

        <Box sx={{ display: 'flex', gap: 0.5 }}>
          {onRefresh && (
            <Tooltip title="Refresh notifications" arrow>
              <IconButton onClick={onRefresh} aria-label="Refresh notifications">
                <RefreshIcon />
              </IconButton>
            </Tooltip>
          )}
          {isAuthenticated && (
            <Tooltip title="Logout" arrow>
              <IconButton onClick={logout} aria-label="Logout">
                <LogoutIcon />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
});
