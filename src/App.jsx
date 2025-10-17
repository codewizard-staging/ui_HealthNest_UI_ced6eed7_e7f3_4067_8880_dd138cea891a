import React from 'react';
import Routes from "./Routes";
import { BrowserRouter as Router } from "react-router-dom";
import { Header, Wrapper, Drawer } from 'components';
import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { LightTheme } from "./theme";

global.Busy = (bBool) => {
  var x = document.getElementById("busyloader");
  if (x) x.className = bBool ? "loader display-block" : "loader display-none";
};

global.AlertPopup = (type, msg) => {
  sessionStorage.setItem('alert', JSON.stringify({ msg, type }));
};

function App() {
  const [open, setOpen] = React.useState(true);
  const [customTheme, setCustomTheme] = React.useState(LightTheme);

  const OnDrawerClicked = () => { setOpen(!open); }
  return (
    <ThemeProvider theme={customTheme}>
      <CssBaseline />
      <Router>
        <Box sx={{ flexGrow: 1 }}>
          <Header open={open} onDrawerClicked={OnDrawerClicked} />
          <Drawer open={open} />
          <Wrapper open={open}>
          <Routes />
          </Wrapper>
        </Box>
      </Router>
    </ThemeProvider>

  );
}

export default App;