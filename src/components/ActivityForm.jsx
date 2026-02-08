import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Paper,
  Typography,
  Grid,
} from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import React, { useState } from "react";
import { addActivity } from "../services/api";

const ActivityForm = ({ onActivityAdded }) => {
  const [activity, setActivity] = useState({
    type: "RUNNING",
    duration: "",
    caloriesBurned: "",
    additionalMetrics: {},
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addActivity(activity);
      onActivityAdded();
      setActivity({ type: "RUNNING", duration: "", caloriesBurned: "" });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        mb: 4,
        borderRadius: 2,
        backgroundImage:
          "linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(220, 4, 78, 0.05) 100%)",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <FitnessCenterIcon
          sx={{ mr: 1, fontSize: 28, color: "primary.main" }}
        />
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Log Your Activity
        </Typography>
      </Box>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: "block", mb: 3 }}
      >
        Track your workouts and monitor your progress
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Activity Type</InputLabel>
              <Select
                value={activity.type}
                label="Activity Type"
                onChange={(e) =>
                  setActivity({ ...activity, type: e.target.value })
                }
              >
                <MenuItem value="RUNNING">🏃 Running</MenuItem>
                <MenuItem value="WALKING">🚶 Walking</MenuItem>
                <MenuItem value="CYCLING">🚴 Cycling</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Duration (Minutes)"
              type="number"
              variant="outlined"
              value={activity.duration}
              onChange={(e) =>
                setActivity({ ...activity, duration: e.target.value })
              }
              placeholder="e.g., 30"
              inputProps={{ min: 0 }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Calories Burned"
              type="number"
              variant="outlined"
              value={activity.caloriesBurned}
              onChange={(e) =>
                setActivity({ ...activity, caloriesBurned: e.target.value })
              }
              placeholder="e.g., 250"
              inputProps={{ min: 0 }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{ py: 1.8, fontWeight: 600, fontSize: "1rem" }}
            >
              + Add Activity
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default ActivityForm;
