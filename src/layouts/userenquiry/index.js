import React, { useState, useEffect } from "react";
import axios from "axios";
import Papa from "papaparse";
import {
  Grid,
  Box,
  TextField,
  Select,
  MenuItem,
  Button,
  Typography,
  Card,
  CardContent,
  useMediaQuery,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  InputAdornment,
  Chip,
} from "@mui/material";
import { Refresh, GetApp, Search as SearchIcon, FilterList } from "@mui/icons-material";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";

import MDBox from "components/MDBox";
import { format } from "date-fns";
import EnquiryTable from "./EnquiryTable"; // Adjust path as needed
import EnquiryModal from "./EnquiryModal"; // Adjust path as needed

// API endpoints
const API_URL = "http://192.168.0.112:3000/enquiry";
const UPDATE_API_URL = "http://192.168.0.112:3000/enquiry";

function Enquiry() {
  const [enquiries, setEnquiries] = useState([]);
  const [filteredEnquiries, setFilteredEnquiries] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [currentEnquiry, setCurrentEnquiry] = useState({
    id: null,
    name: "",
    phone: "",
    email: "",
    partnerType: "",
    service: "",
    submissionDate: format(new Date(), "yyyy-MM-dd"),
    additionalRequirements: "",
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    partnerType: "All",
    service: "All",
  });
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const isMobile = useMediaQuery("(max-width:960px)");

  const partnerTypes = [
    "All",
    "Individual",
    "Startup", // Added based on DELETE API data
    "Small Business",
    "Enterprise",
    "Business",
    "Consultant",
    "Other",
  ];
  const services = [
    "All",
    "Private Limited Company",
    "One Person Company (OPC)",
    "Limited Liability Partnership (LLP)", // Added based on DELETE API data
    "Partnership Firm",
    "Sole Proprietorship",
    "Section 8 Company (NGO)",
    "GST Registration",
    "Income Tax Filing",
    "Trademark Registration",
    "Copyright Registration",
    "Patent Registration",
    "Business Consultation",
    "Website Development",
    "Other",
  ];

  // Fetch all enquiries
  useEffect(() => {
    const fetchEnquiries = async () => {
      setLoading(true);
      try {
        const response = await axios.get(API_URL);
        if (response.data.status === "success") {
          const mappedEnquiries = response.data.result.map((enq) => ({
            id: enq._id,
            name: enq.fullName,
            phone: enq.phoneNumber,
            email: enq.email,
            partnerType: enq.partnerType,
            service: enq.serviceRequired,
            submissionDate: format(new Date(enq.createdAt), "yyyy-MM-dd"),
            additionalRequirements: enq.additionalRequirements || "",
          }));
          setEnquiries(mappedEnquiries);
          setFilteredEnquiries(mappedEnquiries);
        } else {
          throw new Error("Failed to fetch enquiries");
        }
      } catch (err) {
        console.error("Error fetching enquiries:", err);
        showSnackbar("Failed to fetch enquiries", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchEnquiries();
  }, []);

  // Filter enquiries based on search and filters
  useEffect(() => {
    let result = enquiries;

    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(lowerSearch) ||
          e.email.toLowerCase().includes(lowerSearch) ||
          e.phone.includes(lowerSearch) ||
          e.partnerType.toLowerCase().includes(lowerSearch) ||
          e.service.toLowerCase().includes(lowerSearch) ||
          e.additionalRequirements?.toLowerCase().includes(lowerSearch)
      );
    }

    if (filters.partnerType !== "All") {
      result = result.filter((e) => e.partnerType === filters.partnerType);
    }
    if (filters.service !== "All") {
      result = result.filter((e) => e.service === filters.service);
    }

    setFilteredEnquiries(result);
  }, [search, filters, enquiries]);

  const handleOpenModal = (enquiry = null, editMode = false) => {
    setCurrentEnquiry(
      enquiry || {
        id: null,
        name: "",
        phone: "",
        email: "",
        partnerType: "",
        service: "",
        submissionDate: format(new Date(), "yyyy-MM-dd"),
        additionalRequirements: "",
      }
    );
    setIsEditMode(editMode);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setIsEditMode(false);
  };

  // Save or update enquiry using PATCH API
  const handleSaveEnquiry = async () => {
    try {
      if (isEditMode && currentEnquiry.id) {
        const payload = {
          fullName: currentEnquiry.name,
          phoneNumber: currentEnquiry.phone,
          email: currentEnquiry.email,
          partnerType: currentEnquiry.partnerType,
          serviceRequired: currentEnquiry.service,
          additionalRequirements: currentEnquiry.additionalRequirements || "",
        };

        const response = await axios.patch(`${UPDATE_API_URL}/${currentEnquiry.id}`, payload);
        if (response.data.status === "success") {
          const updatedEnquiry = {
            id: response.data.result._id,
            name: response.data.result.fullName,
            phone: response.data.result.phoneNumber,
            email: response.data.result.email,
            partnerType: response.data.result.partnerType,
            service: response.data.result.serviceRequired,
            submissionDate: format(new Date(response.data.result.updatedAt), "yyyy-MM-dd"),
            additionalRequirements: response.data.result.additionalRequirements || "",
          };

          setEnquiries((prev) =>
            prev.map((e) => (e.id === currentEnquiry.id ? updatedEnquiry : e))
          );
          setFilteredEnquiries((prev) =>
            prev.map((e) => (e.id === currentEnquiry.id ? updatedEnquiry : e))
          );

          handleCloseModal();
          showSnackbar("Enquiry updated successfully!", "success");
        } else {
          throw new Error("Failed to update enquiry");
        }
      } else {
        showSnackbar("Cannot create new enquiry in this mode", "warning");
      }
    } catch (err) {
      console.error("Error updating enquiry:", err);
      showSnackbar("Failed to update enquiry.", "error");
    }
  };

  // Delete enquiry using DELETE API
  const handleDeleteEnquiry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) return;
    try {
      const response = await axios.delete(`${UPDATE_API_URL}/${id}`);
      if (response.data.status === "success") {
        setEnquiries((prev) => prev.filter((e) => e.id !== id));
        setFilteredEnquiries((prev) => prev.filter((e) => e.id !== id));
        if (currentEnquiry.id === id) handleCloseModal();
        showSnackbar("Enquiry deleted successfully!", "success");
      } else {
        throw new Error("Failed to delete enquiry");
      }
    } catch (err) {
      console.error("Error deleting enquiry:", err);
      showSnackbar("Failed to delete enquiry.", "error");
    }
  };

  const handleExport = () => {
    const csvData = Papa.unparse(filteredEnquiries);
    const blob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `enquiries_${format(new Date(), "yyyy-MM-dd")}.csv`;
    link.click();
    showSnackbar("Enquiries exported successfully!", "success");
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleResetFilters = () => {
    setFilters({
      partnerType: "All",
      service: "All",
    });
    setSearch("");
    showSnackbar("Filters reset successfully", "info");
  };

  const activeFilterCount = Object.values(filters).filter((v) => v !== "All").length;

  return (
    <DashboardLayout>
      {/* <DashboardNavbar /> */}
      <MDBox mt={6} mb={3} minHeight="calc(100vh - 200px)" px={0}>
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12}>
            {/* Header Section */}
            <MDBox
              sx={{
                bgcolor: "background.paper",
                p: { xs: 2, md: 3 },
                borderRadius: 2,
                boxShadow: 3,
                mb: 3,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", md: "center" },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                    User Enquiries
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage and track all customer enquiries in one place
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    startIcon={<Refresh />}
                    onClick={handleResetFilters}
                    sx={{
                      height: 40,
                      color: "primary.main",
                      borderColor: "primary.main",
                      "&:hover": {
                        backgroundColor: "primary.light",
                        borderColor: "primary.dark",
                        color: "primary.contrastText",
                      },
                    }}
                  >
                    Reset
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<GetApp />}
                    onClick={handleExport}
                    disabled={filteredEnquiries.length === 0}
                    sx={{ height: 40 }}
                  >
                    Export
                  </Button>
                </Box>
              </Box>
            </MDBox>

            {/* Stats Cards */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ bgcolor: "primary.main", color: "white", boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                      Total Enquiries
                    </Typography>
                    <Typography variant="h4" fontWeight={700}>
                      {enquiries.length}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Filters Section */}
            <MDBox
              sx={{
                bgcolor: "background.paper",
                p: { xs: 2, md: 3 },
                borderRadius: 2,
                boxShadow: 3,
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <FilterList sx={{ mr: 1, color: "text.secondary" }} />
                <Typography variant="h6" fontWeight={600}>
                  Filters
                </Typography>
                {activeFilterCount > 0 && (
                  <Chip
                    label={`${activeFilterCount} active`}
                    size="small"
                    color="primary"
                    sx={{ ml: 1 }}
                  />
                )}
              </Box>

              <Grid container spacing={2}>
                {/* Search Field */}
                <Grid item xs={12} md={6} lg={4}>
                  <TextField
                    fullWidth
                    label="Search Enquiries"
                    placeholder="Name, email, phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: 56,
                        "& .MuiSelect-select, & input": {
                          height: 56,
                          display: "flex",
                          alignItems: "center",
                          padding: "0 14px",
                        },
                      },
                      "& .MuiInputLabel-root": {
                        top: 10,
                      },
                      "& .MuiInputLabel-root.Mui-focused": {
                        top: 6,
                      },
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>

                {/* Partner Type Filter */}
                <Grid item xs={12} sm={6} md={3} lg={4}>
                  <FormControl fullWidth size="small" sx={{ height: 56 }}>
                    <InputLabel id="partner-type-label" sx={{ lineHeight: "56px" }}>
                      Partner Type
                    </InputLabel>
                    <Select
                      labelId="partner-type-label"
                      value={filters.partnerType}
                      onChange={(e) =>
                        setFilters((prev) => ({ ...prev, partnerType: e.target.value }))
                      }
                      label="Partner Type"
                      sx={{
                        height: 56,
                        display: "flex",
                        alignItems: "center",
                        "& .MuiSelect-select": {
                          lineHeight: "56px",
                        },
                      }}
                    >
                      {partnerTypes.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Service Filter */}
                <Grid item xs={12} sm={6} md={3} lg={4}>
                  <FormControl fullWidth size="small" sx={{ height: 56 }}>
                    <InputLabel id="service-label" sx={{ lineHeight: "56px" }}>
                      Service Required
                    </InputLabel>
                    <Select
                      labelId="service-label"
                      value={filters.service}
                      onChange={(e) => setFilters((prev) => ({ ...prev, service: e.target.value }))}
                      label="Service Required"
                      sx={{
                        height: 56,
                        display: "flex",
                        alignItems: "center",
                        "& .MuiSelect-select": {
                          lineHeight: "56px",
                        },
                      }}
                    >
                      {services.map((service) => (
                        <MenuItem key={service} value={service}>
                          {service}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Active Filters Display */}
              {(search || activeFilterCount > 0) && (
                <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {search && (
                    <Chip
                      label={`Search: "${search}"`}
                      onDelete={() => setSearch("")}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  )}
                  {filters.partnerType !== "All" && (
                    <Chip
                      label={`Partner: ${filters.partnerType}`}
                      onDelete={() => setFilters((prev) => ({ ...prev, partnerType: "All" }))}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  )}
                  {filters.service !== "All" && (
                    <Chip
                      label={`Service: ${filters.service}`}
                      onDelete={() => setFilters((prev) => ({ ...prev, service: "All" }))}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  )}
                </Box>
              )}
            </MDBox>

            {/* Results Summary */}
            <Box sx={{ mb: 2, display: "flex", justifyContent: "space-between", px: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Showing {filteredEnquiries.length} of {enquiries.length} enquiries
              </Typography>
            </Box>

            {/* Enquiry Table */}
            <EnquiryTable
              enquiries={filteredEnquiries}
              onView={(enquiry) => handleOpenModal(enquiry, false)}
              onEdit={(enquiry) => handleOpenModal(enquiry, true)}
              onDelete={handleDeleteEnquiry}
              loading={loading}
            />
          </Grid>
        </Grid>
      </MDBox>

      {/* Enquiry Modal */}
      <EnquiryModal
        open={openModal}
        onClose={handleCloseModal}
        currentEnquiry={currentEnquiry}
        onChange={(e) =>
          setCurrentEnquiry((prev) => ({ ...prev, [e.target.name]: e.target.value }))
        }
        onSave={handleSaveEnquiry}
        onDelete={handleDeleteEnquiry}
        isEditMode={isEditMode}
      />

      {/* Snackbar Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
          variant="filled"
          elevation={6}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </DashboardLayout>
  );
}

export default Enquiry;
