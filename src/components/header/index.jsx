import * as React from 'react';
import { AppBar, Toolbar, Typography, CssBaseline } from '@mui/material';
import LogoIcon from "../../assets/Logo.png";
import { Image } from 'components';

const Component = () => {
    return (
        <>
            <CssBaseline />
            <AppBar elevation={1} position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 , height:"58px", justifyContent:"center", display:"flex"}}>
                <Toolbar sx={{ height : 58 }}>
                    <Image sx={{ width: 40, height: 40, mr: 5 }} alt="logo" src={LogoIcon} />

                    <Typography variant="h5" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 700, color: "secondary.main" }}>
                        Health Nest
                    </Typography>
                </Toolbar>
            </AppBar>
        </>
    );
}

export default Component;
