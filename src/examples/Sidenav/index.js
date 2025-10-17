import { useState, useEffect } from "react";
import { useLocation, NavLink, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import SidenavCollapse from "examples/Sidenav/SidenavCollapse";
import SidenavRoot from "examples/Sidenav/SidenavRoot";
import sidenavLogoLabel from "examples/Sidenav/styles/sidenav";
import {
  useMaterialUIController,
  setMiniSidenav,
  setTransparentSidenav,
  setWhiteSidenav,
} from "context";

function Sidenav({ color, brand, brandName, routes, ...rest }) {
  const [controller, dispatch] = useMaterialUIController();
  const { miniSidenav, transparentSidenav, whiteSidenav, darkMode } = controller;
  const location = useLocation();
  const collapseName = location.pathname.replace("/", "");
  const navigate = useNavigate();
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between("md", "lg"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [open, setOpen] = useState(isLargeScreen);
  const [dialogOpen, setDialogOpen] = useState(false);

  let textColor = "white";
  if (transparentSidenav || (whiteSidenav && !darkMode)) {
    textColor = "dark";
  } else if (whiteSidenav && darkMode) {
    textColor = "inherit";
  }

  const toggleSidenav = () => {
    const newOpenState = !open;
    setOpen(newOpenState);
    setMiniSidenav(dispatch, !newOpenState);
  };

  useEffect(() => {
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const isMini = window.innerWidth < theme.breakpoints.values.lg;
        setMiniSidenav(dispatch, isMini);
        setTransparentSidenav(dispatch, isMini ? false : transparentSidenav);
        setWhiteSidenav(dispatch, isMini ? false : whiteSidenav);
        setOpen(!isMini);
      }, 100);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [dispatch, transparentSidenav, whiteSidenav, theme.breakpoints.values.lg]);

  const getSidebarWidth = () => {
    if (miniSidenav) return "80px";
    if (isLargeScreen) return "260px";
    if (isMediumScreen) return "220px";
    return "80%";
  };

  // Handle logout dialog
  const handleLogoutClick = (e) => {
    e.preventDefault();
    setDialogOpen(true);
  };

  const handleDialogClose = (confirm) => {
    setDialogOpen(false);
    if (confirm) {
      navigate("/logout");
    }
  };

  const renderRoutes = routes.map(({ type, name, icon, title, noCollapse, key, href, route }) => {
    let returnValue;

    if (type === "collapse") {
      if (key === "logout") {
        returnValue = (
          <SidenavCollapse
            key={key}
            name={name}
            icon={icon}
            active={key === collapseName}
            noCollapse={noCollapse}
            onClick={handleLogoutClick}
            sx={{ cursor: "pointer" }}
            aria-label={`Log out`}
          />
        );
      } else {
        returnValue = href ? (
          <Link
            href={href}
            key={key}
            target="_blank"
            rel="noreferrer"
            sx={{ textDecoration: "none" }}
            aria-label={`Navigate to ${name}`}
          >
            <SidenavCollapse
              name={name}
              icon={icon}
              active={key === collapseName}
              noCollapse={noCollapse}
            />
          </Link>
        ) : (
          <NavLink
            key={key}
            to={route}
            onClick={() => (isSmallScreen || isMediumScreen) && setOpen(false)}
            aria-label={`Navigate to ${name}`}
          >
            <SidenavCollapse name={name} icon={icon} active={key === collapseName} />
          </NavLink>
        );
      }
    } else if (type === "title") {
      returnValue = (
        <MDTypography
          key={key}
          color={textColor}
          display="block"
          variant={isSmallScreen ? "caption" : "button"}
          fontWeight="bold"
          textTransform="uppercase"
          pl={3}
          mt={2}
          mb={1}
          ml={1}
        >
          {title}
        </MDTypography>
      );
    } else if (type === "divider") {
      returnValue = (
        <Divider
          key={key}
          light={
            (!darkMode && !whiteSidenav && !transparentSidenav) ||
            (darkMode && !transparentSidenav && whiteSidenav)
          }
        />
      );
    }

    return returnValue;
  });

  return (
    <>
      {!isLargeScreen && (
        <MDBox
          position="fixed"
          top={16}
          left={16}
          zIndex={theme.zIndex.appBar + 1}
          sx={{ display: { xs: "block", lg: "none" } }}
        >
          <IconButton
            color="inherit"
            onClick={toggleSidenav}
            aria-label={open ? "Close sidebar" : "Open sidebar"}
            sx={{
              backgroundColor: theme.palette[color].main,
              "&:hover": { backgroundColor: theme.palette[color].dark },
              transition: theme.transitions.create("background-color", {
                duration: theme.transitions.duration.short,
              }),
            }}
          >
            <Icon>{open ? "close" : "menu"}</Icon>
          </IconButton>
        </MDBox>
      )}
      <SidenavRoot
        {...rest}
        variant={isLargeScreen ? "permanent" : "temporary"}
        ownerState={{ transparentSidenav, whiteSidenav, miniSidenav, darkMode }}
        open={open}
        onClose={!isLargeScreen ? toggleSidenav : undefined}
        sx={{
          transition: theme.transitions.create(["width", "transform"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.standard,
          }),
          [theme.breakpoints.down("lg")]: {
            transform: open ? "translateX(0)" : "translateX(-100%)",
            width: open ? getSidebarWidth() : "0px",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: theme.zIndex.modal,
            boxShadow: open ? theme.shadows.lg : "none",
            height: "100vh",
            overflowY: "auto",
            "&::-webkit-scrollbar": {
              width: "6px",
              backgroundColor: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: theme.palette.grey[400],
              borderRadius: "10px",
            },
            "&:hover::-webkit-scrollbar": {
              backgroundColor: theme.palette.grey[200],
            },
          },
          [theme.breakpoints.up("lg")]: {
            width: getSidebarWidth(),
            position: "sticky",
            top: 0,
            left: 0,
            height: "auto",
            maxHeight: "100vh",
            overflowY: "auto",
            "&::-webkit-scrollbar": {
              width: "6px",
              backgroundColor: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: theme.palette.grey[400],
              borderRadius: "10px",
            },
            "&:hover::-webkit-scrollbar": {
              backgroundColor: theme.palette.grey[200],
            },
          },
        }}
      >
        <MDBox pt={3} pb={1} px={isSmallScreen ? 2 : 4} textAlign="center">
          {!isLargeScreen && (
            <MDBox
              position="absolute"
              top={0}
              right={0}
              p={1.625}
              onClick={toggleSidenav}
              sx={{ cursor: "pointer" }}
              aria-label="Close sidebar"
            >
              <MDTypography variant="h6" color="secondary">
                <Icon sx={{ fontWeight: "bold" }}>close</Icon>
              </MDTypography>
            </MDBox>
          )}
          <MDBox component={NavLink} to="/" display="flex" alignItems="center">
            {brand && (
              <MDBox
                component="img"
                src={brand}
                alt="Brand logo"
                width={isSmallScreen ? "1.5rem" : "2rem"}
              />
            )}
            <MDBox
              width={!brandName && "100%"}
              sx={(theme) => sidenavLogoLabel(theme, { miniSidenav })}
            >
              <MDTypography
                component="h6"
                variant={isSmallScreen ? "caption" : "button"}
                fontWeight="medium"
                color={textColor}
              >
                {brandName}
              </MDTypography>
            </MDBox>
          </MDBox>
        </MDBox>
        <Divider
          light={
            (!darkMode && !whiteSidenav && !transparentSidenav) ||
            (darkMode && !transparentSidenav && whiteSidenav)
          }
        />
        <List
          sx={{
            [theme.breakpoints.down("lg")]: {
              height: "auto",
              maxHeight: "calc(100vh - 80px)",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            },
          }}
        >
          {renderRoutes}
        </List>
      </SidenavRoot>
      {/* Professional Logout Confirmation Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => handleDialogClose(false)}
        aria-labelledby="logout-dialog-title"
        aria-describedby="logout-dialog-description"
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "12px",
            padding: 2,
            boxShadow: theme.shadows[10],
            width: { xs: "90%", sm: "400px" },
            maxWidth: "400px",
          },
        }}
      >
        <DialogTitle
          id="logout-dialog-title"
          sx={{
            fontSize: "1.25rem",
            fontWeight: theme.typography.fontWeightBold,
            color: theme.palette[color].main,
            textAlign: "center",
            pb: 1,
          }}
        >
          Confirm Logout
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            id="logout-dialog-description"
            sx={{
              fontSize: "1rem",
              color: theme.palette.text.primary,
              textAlign: "center",
            }}
          >
            Are you sure you want to log out of your account?
          </DialogContentText>
        </DialogContent>
        <DialogActions
          sx={{
            justifyContent: "center",
            pb: 2,
            gap: 2,
          }}
        >
          <Button
            onClick={() => handleDialogClose(false)}
            variant="outlined"
            color="secondary"
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: theme.typography.fontWeightMedium,
              px: 3,
              borderColor: theme.palette.secondary.main, // darker border
              color: theme.palette.secondary.main, // text color same as border
              "&:hover": {
                borderColor: theme.palette.secondary.dark,
                backgroundColor: theme.palette.grey[200], // slightly darker on hover
              },
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={() => handleDialogClose(true)}
            variant="contained"
            color={color} // Use the 'info' color from props
            autoFocus
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: theme.typography.fontWeightMedium,
              px: 3,
              "&:hover": {
                backgroundColor: theme.palette[color].dark,
              },
            }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

Sidenav.defaultProps = {
  color: "info",
  brand: "",
};

Sidenav.propTypes = {
  color: PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark"]),
  brand: PropTypes.string,
  brandName: PropTypes.string.isRequired,
  routes: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default Sidenav;
