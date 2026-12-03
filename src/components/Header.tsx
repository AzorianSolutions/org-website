import * as React from 'react';
import {
    Box, Container, AppBar, Toolbar, Typography, Button, IconButton, Link, Menu, MenuItem
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Image from "next/image";
import NextLink from 'next/link';
import {useAppSelector} from '@/store/store';
import Logo from '@/assets/img/logo-primary-small.png';
import LogoFull from '@/assets/img/logo-full.ai.png';


function ResponsiveAppBar() {
    const navItems = useAppSelector((state) => state.ui.navItems);
    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        setAnchorElNav(null);
        return true;
    };

    return (
        <AppBar color="secondary" position="sticky" elevation={1}
                sx={{paddingX: 1, boxShadow: '0 0 2px rgba(185,185,185,1)'}}>
            <Toolbar disableGutters>
                <Container sx={{paddingX: 1, display: 'flex', alignItems: 'center'}}>
                    <Box sx={{flexGrow: 0, display: {xs: 'none', md: 'flex'}, mr: 5}}>
                        <Link href="/" onClick={handleNavClick} title="Azorian Solutions">
                            <Image src={LogoFull} alt={'Azorian Solutions Logo'} height={50} style={{display: 'block'}}/>
                        </Link>
                    </Box>
                    <Box sx={{flexGrow: 0, display: {xs: 'none', md: 'flex'}}}>
                        {navItems.map((ni, index) => (
                            <Button
                                key={index}
                                href={ni.path}
                                data-path={ni.path}
                                onClick={handleNavClick}
                                className="headerNav"
                                sx={{my: 2, mx: 2, display: 'block'}}
                            >
                                {ni.label}
                            </Button>
                        ))}
                    </Box>
                    <Box sx={{flexGrow: 1, display: {xs: 'flex', md: 'none'}}}>
                        <IconButton
                            size="large"
                            aria-label="Open Menu"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleOpenNavMenu}
                            color="inherit"
                        >
                            <MenuIcon/>
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'left',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            open={Boolean(anchorElNav)}
                            onClose={handleCloseNavMenu}
                            sx={{display: {xs: 'block', md: 'none'}}}
                        >
                            {navItems.map((ni, index) => (
                                <MenuItem key={index} component={NextLink} href={ni.path} onClick={handleNavClick}>
                                    <Typography sx={{textAlign: 'center'}}>{ni.label}</Typography>
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                    <Box sx={{flexGrow: 1, display: {xs: 'flex', md: 'none'}}}>
                        <Link href="/" onClick={handleNavClick} title="Azorian Solutions">
                            <Image src={LogoFull} alt={'Azorian Solutions Logo'} width={300} style={{display: 'block'}}/>
                        </Link>
                    </Box>
                </Container>
            </Toolbar>
        </AppBar>
    );
}

export default ResponsiveAppBar;
