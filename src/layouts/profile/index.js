import React, { useState, useEffect } from "react";
import axios from "axios";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";

// @mui icons
import EmailIcon from "@mui/icons-material/Email";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import InfoIcon from "@mui/icons-material/Info";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ImageIcon from "@mui/icons-material/Image";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";

// Layout components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";

// API base
const BASE_URL = "http://192.168.0.112:3000";
const PROFILE_ID = "68f0c36a804359e7672716c6";
const IMAGE_BASE_URL = `${BASE_URL}/uploads/`; // Adjust this based on where your backend serves images
const IMAGE_FIELD_NAME = "image"; // Match this with your backend's expected field name

function Overview() {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [tempUser, setTempUser] = useState({});
  const [imagePreview, setImagePreview] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ open: false, message: "", severity: "success" });

  // Validation functions
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPassword = (password) =>
    password ? password.length >= 6 && password.length <= 32 : true;
  const isValidFullName = (fullName) => (fullName ? fullName.length >= 2 : false);
  const isValidImage = (file) => {
    if (!file) return true;
    const validTypes = ["image/jpeg", "image/png", "image/gif"];
    return validTypes.includes(file.type) && file.size <= 5 * 1024 * 1024; // 5MB limit
  };

  // Construct image URL
  const constructImageUrl = (imagePath) => {
    if (!imagePath) return "";
    if (imagePath.startsWith("http")) return imagePath; // Full URL
    return `${IMAGE_BASE_URL}${imagePath.startsWith("/") ? imagePath.substring(1) : imagePath}`;
  };

  // Fetch profile data
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${BASE_URL}/loginpage/${PROFILE_ID}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        console.log("GET API Response:", res.data);

        if (res.data.status) {
          let result = res.data.result;
          if (result && result.result) result = result.result;
          const userData = {
            fullName: result.fullName || "N/A",
            email: result.email || "",
            bio: result.bio || "",
            profilePicture: result.profilePicture || result.image || result.avatar || "",
            accountCreated: result.createdAt
              ? new Date(result.createdAt).toLocaleDateString()
              : "N/A",
            lastLogin: result.updatedAt ? new Date(result.updatedAt).toLocaleString() : "N/A",
          };
          console.log("Fetched Profile Image Path:", userData.profilePicture);
          setUser(userData);
          setImagePreview(constructImageUrl(userData.profilePicture));
        } else {
          setAlert({
            open: true,
            message: res.data.message || "Failed to load profile!",
            severity: "error",
          });
        }
      } catch (error) {
        console.error("Error fetching profile:", error.response?.data || error.message);
        setAlert({
          open: true,
          message: error.response?.data?.message || "Error fetching profile!",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleEdit = () => {
    setTempUser({ ...user, password: "" });
    setImagePreview(user.profileImage ? constructImageUrl(user.profileImage) : "");
    setSelectedImage(null);
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    setImagePreview(user.profileImage ? constructImageUrl(user.profileImage) : "");
    setSelectedImage(null);
    setTempUser({});
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }
  };

  const handleChange = (e) => {
    setTempUser({
      ...tempUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && isValidImage(file)) {
      if (imagePreview && imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview); // Clean up previous blob
      }
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
      setAlert({
        open: true,
        message: `Image selected: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`,
        severity: "info",
      });
    } else {
      setAlert({
        open: true,
        message: "Please select a valid image (JPEG/PNG/GIF, max 5MB)",
        severity: "error",
      });
      e.target.value = ""; // Clear input
    }
  };

  const hasChanges = () => {
    return (
      tempUser.fullName !== user.fullName ||
      tempUser.email !== user.email ||
      tempUser.bio !== user.bio ||
      (tempUser.password && tempUser.password !== "") ||
      selectedImage !== null
    );
  };

  const handleSave = async () => {
    if (!isValidEmail(tempUser.email)) {
      setAlert({ open: true, message: "Please enter a valid email address", severity: "error" });
      return;
    }
    if (!isValidPassword(tempUser.password)) {
      setAlert({
        open: true,
        message: "Password must be between 6 and 32 characters",
        severity: "error",
      });
      return;
    }
    if (!isValidFullName(tempUser.fullName)) {
      setAlert({
        open: true,
        message: "Full name must be at least 2 characters",
        severity: "error",
      });
      return;
    }
    if (selectedImage && !isValidImage(selectedImage)) {
      setAlert({
        open: true,
        message: "Please select a valid image (JPEG/PNG/GIF, max 5MB)",
        severity: "error",
      });
      return;
    }

    if (!hasChanges()) {
      setAlert({
        open: true,
        message: "No changes to save",
        severity: "info",
      });
      setEditing(false);
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const formData = new FormData();
      formData.append("fullName", tempUser.fullName);
      formData.append("email", tempUser.email);
      formData.append("bio", tempUser.bio);
      if (tempUser.password) formData.append("password", tempUser.password);
      if (selectedImage) formData.append(IMAGE_FIELD_NAME, selectedImage);

      console.log(
        "Sending FormData:",
        Array.from(formData.entries()).map(([key, value]) => ({ key, value: value.name || value }))
      );

      const response = await axios.patch(`${BASE_URL}/loginpage/${PROFILE_ID}`, formData, {
        headers: {
          ...headers,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("PATCH API Response:", response.data);

      if (response.data.status) {
        let updatedData = response.data.result;
        if (updatedData && updatedData.result) updatedData = updatedData.result;
        const newUserData = {
          fullName: updatedData.fullName || "N/A",
          email: updatedData.email || "",
          bio: updatedData.bio || "",
          profileImage: updatedData.profileImage || updatedData.image || updatedData.avatar || "",
          accountCreated: updatedData.createdAt
            ? new Date(updatedData.createdAt).toLocaleDateString()
            : "N/A",
          lastLogin: updatedData.updatedAt
            ? new Date(updatedData.updatedAt).toLocaleString()
            : "N/A",
        };
        console.log("Updated Profile Image Path:", newUserData.profileImage);
        setUser(newUserData);
        setImagePreview(constructImageUrl(newUserData.profileImage)); // Directly set the new image URL
        if (imagePreview && imagePreview.startsWith("blob:")) {
          URL.revokeObjectURL(imagePreview); // Clean up blob URL
        }
        setSelectedImage(null);
        setEditing(false);
        setTempUser({});
        setAlert({
          open: true,
          message: response.data.message || "Profile updated successfully!",
          severity: "success",
        });
      } else {
        setAlert({
          open: true,
          message: response.data.message || "Failed to update profile!",
          severity: "error",
        });
      }
    } catch (error) {
      console.error("Error updating profile:", error.response?.data || error.message);
      setAlert({
        open: true,
        message: error.response?.data?.message || "Error updating profile!",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  // Cleanup blob URLs

  if (loading || !user) {
    return (
      <DashboardLayout>
        <MDBox display="flex" justifyContent="center" alignItems="center" height="80vh">
          <CircularProgress color="info" />
          <MDTypography variant="h6" color="text" ml={2}>
            Loading profile...
          </MDTypography>
        </MDBox>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <MDBox py={4} px={{ xs: 2, sm: 3, md: 4 }}>
        <Grid container justifyContent="center">
          <Grid item xs={12} md={8} lg={6}>
            <MDBox
              bgColor="white"
              borderRadius="lg"
              coloredShadow="info"
              p={4}
              sx={{
                boxShadow: ({ boxShadows: { xxl } }) => xxl,
                transition: "all 0.3s ease-in-out",
              }}
            >
              <MDBox display="flex" flexDirection="column" alignItems="center" mb={4}>
                <Avatar
                  src={imagePreview || undefined} // Use undefined if no image to avoid invalid src
                  alt={tempUser.fullName || user.fullName}
                  sx={{
                    width: { xs: 100, sm: 120 },
                    height: { xs: 100, sm: 120 },
                    mb: 2,
                    border: "2px solid",
                    borderColor: "info.main",
                    backgroundColor: imagePreview ? "transparent" : "grey.300",
                  }}
                />
                {editing && (
                  <MDBox mb={2}>
                    <MDButton
                      variant="outlined"
                      color="info"
                      component="label"
                      startIcon={<ImageIcon />}
                      disabled={loading}
                    >
                      {selectedImage ? "Change Image" : "Upload Profile Image"}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/gif"
                        hidden
                        onChange={handleImageChange}
                      />
                    </MDButton>
                    {selectedImage && (
                      <MDTypography variant="caption" color="text" display="block" mt={1}>
                        Selected: {selectedImage.name} (
                        {(selectedImage.size / 1024 / 1024).toFixed(2)} MB)
                      </MDTypography>
                    )}
                  </MDBox>
                )}
                {editing ? (
                  <MDInput
                    type="text"
                    label="Full Name"
                    name="fullName"
                    value={tempUser.fullName || ""}
                    onChange={handleChange}
                    fullWidth
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <AccountCircleIcon />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ mb: 2 }}
                  />
                ) : (
                  <MDTypography variant="h4" fontWeight="medium" color="dark" mb={1}>
                    {user.fullName}
                  </MDTypography>
                )}
              </MDBox>

              <Divider sx={{ my: 3 }} />

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <MDBox display="flex" alignItems="center" mb={2}>
                    <EmailIcon sx={{ mr: 1.5, color: "info.main" }} />
                    <MDBox width="100%">
                      <MDTypography variant="button" color="text" fontWeight="medium">
                        Email Address
                      </MDTypography>
                      {editing ? (
                        <MDInput
                          type="email"
                          name="email"
                          value={tempUser.email || ""}
                          onChange={handleChange}
                          fullWidth
                          margin="dense"
                        />
                      ) : (
                        <MDTypography variant="body2" color="dark">
                          {user.email}
                        </MDTypography>
                      )}
                    </MDBox>
                  </MDBox>
                </Grid>

                {editing && (
                  <Grid item xs={12} sm={6}>
                    <MDBox display="flex" alignItems="center" mb={2}>
                      <MDBox width="100%">
                        <MDTypography variant="button" color="text" fontWeight="medium">
                          New Password (leave blank to keep current)
                        </MDTypography>
                        <MDInput
                          type="password"
                          name="password"
                          value={tempUser.password || ""}
                          onChange={handleChange}
                          fullWidth
                          margin="dense"
                        />
                      </MDBox>
                    </MDBox>
                  </Grid>
                )}

                <Grid item xs={12} sm={6}>
                  <MDBox display="flex" alignItems="center" mb={2}>
                    <CalendarTodayIcon sx={{ mr: 1.5, color: "info.main" }} />
                    <MDBox>
                      <MDTypography variant="button" color="text" fontWeight="medium">
                        Last Login
                      </MDTypography>
                      <MDTypography variant="body2" color="dark">
                        {user.lastLogin}
                      </MDTypography>
                    </MDBox>
                  </MDBox>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <MDBox display="flex" alignItems="center" mb={2}>
                    <CalendarTodayIcon sx={{ mr: 1.5, color: "info.main" }} />
                    <MDBox>
                      <MDTypography variant="button" color="text" fontWeight="medium">
                        Account Created
                      </MDTypography>
                      <MDTypography variant="body2" color="dark">
                        {user.accountCreated}
                      </MDTypography>
                    </MDBox>
                  </MDBox>
                </Grid>

                <Grid item xs={12}>
                  <MDBox display="flex" alignItems="flex-start" mb={2}>
                    <InfoIcon sx={{ mr: 1.5, color: "info.main", mt: 0.5 }} />
                    <MDBox width="100%">
                      <MDTypography variant="button" color="text" fontWeight="medium">
                        Bio
                      </MDTypography>
                      {editing ? (
                        <TextField
                          multiline
                          rows={4}
                          name="bio"
                          value={tempUser.bio || ""}
                          onChange={handleChange}
                          fullWidth
                          variant="outlined"
                          sx={{ mt: 1 }}
                        />
                      ) : (
                        <MDTypography variant="body2" color="dark">
                          {user.bio || "N/A"}
                        </MDTypography>
                      )}
                    </MDBox>
                  </MDBox>
                </Grid>
              </Grid>

              <MDBox mt={4} display="flex" justifyContent="center" gap={2}>
                {editing ? (
                  <>
                    <MDButton
                      variant="gradient"
                      color="success"
                      onClick={handleSave}
                      size="large"
                      disabled={loading}
                    >
                      {loading ? "Saving..." : "Save Changes"}
                    </MDButton>
                    <MDButton
                      variant="outlined"
                      color="error"
                      onClick={handleCancel}
                      size="large"
                      disabled={loading}
                    >
                      Cancel
                    </MDButton>
                  </>
                ) : (
                  <MDButton variant="gradient" color="info" onClick={handleEdit} size="large">
                    Edit Profile
                  </MDButton>
                )}
              </MDBox>
            </MDBox>
          </Grid>
        </Grid>
      </MDBox>

      <Snackbar
        open={alert.open}
        autoHideDuration={4000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity={alert.severity} sx={{ width: "100%" }}>
          {alert.message}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}

export default Overview;
