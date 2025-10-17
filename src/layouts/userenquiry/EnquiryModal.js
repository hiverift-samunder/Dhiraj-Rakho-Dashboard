// EnquiryModal.js
import React from "react";
import PropTypes from "prop-types";
import {
  Grid,
  Box,
  TextField,
  Select,
  MenuItem,
  Typography,
  IconButton,
  FormControl,
  InputLabel,
  Divider,
} from "@mui/material";
import {
  Person,
  Email,
  Phone,
  Business,
  Work,
  CalendarToday,
  Message as MessageIcon,
  Close,
  Delete,
} from "@mui/icons-material";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import { format } from "date-fns";
import Button from "@mui/material/Button";

function EnquiryModal({ open, onClose, currentEnquiry, onChange, onSave, onDelete, isEditMode }) {
  const partnerTypes = [
    "Individual",
    "Startup",
    "Small Business",
    "Enterprise",
    "Consultant",
    "Other",
  ];
  const services = [
    "Private Limited Company",
    "One Person Company (OPC)",
    "Limited Liability Partnership (LLP)",
    "Partnership Firm",
    "Sole Proprietorship",
    "Section 8 Company (NGO)",
    "GST Registration",
    "Income Tax Filing",
    "Trademark Registration",
    "Copyright Registration",
    "Patent Registration",
    "Business Consultation",
    "Other",
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 3,
          boxShadow: 24,
        },
      }}
    >
      <DialogTitle
        sx={{
          fontWeight: 700,
          fontSize: "1.5rem",
          pb: 2,
          borderBottom: 1,
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {isEditMode ? "Edit Enquiry" : "Enquiry Details"}
        </Box>
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 4, py: 3 }}>
        <Grid container spacing={3}>
          {/* Personal Information Section */}
          <Grid item xs={12}>
            <Typography variant="subtitle2" fontWeight={600} color="primary" sx={{ mb: 2 }}>
              Personal Information
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Person sx={{ color: "text.secondary" }} />
              <Box sx={{ flex: 1 }}>
                {isEditMode ? (
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={currentEnquiry.name}
                    onChange={onChange}
                    variant="outlined"
                  />
                ) : (
                  <>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      Full Name
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {currentEnquiry.name}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Phone sx={{ color: "text.secondary" }} />
              <Box sx={{ flex: 1 }}>
                {isEditMode ? (
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    value={currentEnquiry.phone}
                    onChange={onChange}
                    variant="outlined"
                  />
                ) : (
                  <>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      Phone Number
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {currentEnquiry.phone}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Email sx={{ color: "text.secondary" }} />
              <Box sx={{ flex: 1 }}>
                {isEditMode ? (
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    value={currentEnquiry.email}
                    onChange={onChange}
                    variant="outlined"
                  />
                ) : (
                  <>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      Email Address
                    </Typography>
                    <a
                      href={`mailto:${currentEnquiry.email}`}
                      style={{
                        color: "#1976d2",
                        textDecoration: "none",
                        fontWeight: 500,
                      }}
                    >
                      {currentEnquiry.email}
                    </a>
                  </>
                )}
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          {/* Business Information Section */}
          <Grid item xs={12}>
            <Typography variant="subtitle2" fontWeight={600} color="primary" sx={{ mb: 2 }}>
              Business Information
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Business sx={{ color: "text.secondary" }} />
              <Box sx={{ flex: 1 }}>
                {isEditMode ? (
                  <FormControl fullWidth>
                    <InputLabel id="partner-type-label" sx={{ lineHeight: "56px" }}>
                      Partner Type
                    </InputLabel>
                    <Select
                      labelId="partner-type-label"
                      name="partnerType"
                      value={currentEnquiry.partnerType}
                      onChange={onChange}
                      label="Partner Type"
                      sx={{
                        height: 56, // increase height of select box
                        display: "flex",
                        alignItems: "center",
                        "& .MuiSelect-select": {
                          lineHeight: "56px", // vertically center the selected text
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
                ) : (
                  <>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      Partner Type
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {currentEnquiry.partnerType}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <CalendarToday sx={{ color: "text.secondary" }} />
              <Box sx={{ flex: 1 }}>
                {isEditMode ? (
                  <TextField
                    fullWidth
                    label="Submission Date"
                    name="submissionDate"
                    type="date"
                    value={currentEnquiry.submissionDate}
                    onChange={onChange}
                    variant="outlined"
                    InputLabelProps={{ shrink: true }}
                  />
                ) : (
                  <>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      Submission Date
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {currentEnquiry.submissionDate
                        ? format(new Date(currentEnquiry.submissionDate), "MMMM dd, yyyy")
                        : "N/A"}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Work sx={{ color: "text.secondary" }} />
              <Box sx={{ flex: 1 }}>
                {isEditMode ? (
                  <FormControl fullWidth>
                    <InputLabel id="service-label" sx={{ lineHeight: "56px" }}>
                      Service Required
                    </InputLabel>
                    <Select
                      labelId="service-label"
                      name="service"
                      value={currentEnquiry.service}
                      onChange={onChange}
                      label="Service Required"
                      sx={{
                        height: 56, // increase height of select box
                        display: "flex",
                        alignItems: "center",
                        "& .MuiSelect-select": {
                          lineHeight: "56px", // vertically center the selected text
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
                ) : (
                  <>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      Service Required
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {currentEnquiry.service}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          {/* Enquiry Details Section */}
          <Grid item xs={12}>
            <Typography variant="subtitle2" fontWeight={600} color="primary" sx={{ mb: 2 }}>
              Enquiry Details
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
              <MessageIcon sx={{ color: "text.secondary", mt: 0.5 }} />
              <Box sx={{ flex: 1 }}>
                {isEditMode ? (
                  <TextField
                    fullWidth
                    label="Additional Requirements"
                    name="additionalRequirements"
                    value={currentEnquiry.additionalRequirements || ""}
                    onChange={onChange}
                    multiline
                    rows={4}
                    variant="outlined"
                  />
                ) : (
                  <>
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                      Additional Requirements
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 0.5 }}>
                      {currentEnquiry.additionalRequirements ||
                        "No additional requirements specified"}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 4, py: 3, borderTop: 1, borderColor: "divider", gap: 2 }}>
        <Button
          onClick={() => onDelete(currentEnquiry.id)}
          variant="outlined"
          color="error"
          startIcon={<Delete />}
          sx={{
            minWidth: 120,
            color: "error.main",
            borderColor: "error.main",
            "&:hover": {
              backgroundColor: "error.light",
              borderColor: "error.dark",
              color: "error.dark",
            },
          }}
        >
          Delete
        </Button>

        <Box sx={{ flex: 1 }} />

        <Button
          onClick={() => window.open(`mailto:${currentEnquiry.email}`, "_blank")}
          variant="outlined"
          color="primary"
          startIcon={<Email />}
          sx={{
            minWidth: 150,
            color: "primary.main",
            borderColor: "primary.main",
            "&:hover": {
              backgroundColor: "primary.light",
              borderColor: "primary.dark",
              color: "primary.dark",
            },
          }}
        >
          Reply via Email
        </Button>

        {isEditMode && (
          <Button
            onClick={onSave}
            variant="contained"
            color="primary"
            sx={{
              minWidth: 140,
            }}
          >
            Save Changes
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

EnquiryModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  currentEnquiry: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    phone: PropTypes.string,
    email: PropTypes.string,
    partnerType: PropTypes.string,
    service: PropTypes.string,
    submissionDate: PropTypes.string,
    additionalRequirements: PropTypes.string,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  isEditMode: PropTypes.bool.isRequired,
};

export default EnquiryModal;
