import {
  Card,
  CardContent,
  Grid,
  Typography,
  Box,
  Chip,
  Paper,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getActivities, deleteActivity } from "../services/api";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import TwoWheelerIcon from "@mui/icons-material/TwoWheeler";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import TimerIcon from "@mui/icons-material/Timer";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const getActivityIcon = (type) => {
    switch (type) {
      case "RUNNING":
        return <DirectionsRunIcon sx={{ fontSize: 40, color: "#ff5722" }} />;
      case "WALKING":
        return <DirectionsWalkIcon sx={{ fontSize: 40, color: "#4caf50" }} />;
      case "CYCLING":
        return <TwoWheelerIcon sx={{ fontSize: 40, color: "#2196f3" }} />;
      default:
        return <DirectionsRunIcon sx={{ fontSize: 40, color: "#1976d2" }} />;
    }
  };

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      setActivities(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this activity?"))
      return;
    try {
      await deleteActivity(id);
      setActivities((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete activity");
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  if (activities.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: "center", borderRadius: 2 }}>
        <Typography variant="h6" color="text.secondary">
          No activities yet. Log your first workout to get started! 🏃
        </Typography>
      </Paper>
    );
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
        Your Activities
      </Typography>
      <Grid container spacing={2}>
        {activities.map((activity) => (
          <Grid item xs={12} sm={6} md={4} key={activity.id}>
            <Card
              sx={{
                cursor: "pointer",
                transition: "all 0.3s ease",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 6,
                },
                borderRadius: 2,
              }}
              onClick={() => navigate(`/activities/${activity.id}`)}
            >
              <CardContent
                sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  {getActivityIcon(activity.type)}
                  <Typography variant="h6" sx={{ ml: 1, fontWeight: 700 }}>
                    {activity.type}
                  </Typography>
                  <IconButton
                    aria-label="delete"
                    size="small"
                    sx={{ ml: "auto" }}
                    onClick={(e) => handleDelete(activity.id, e)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                  <Chip
                    icon={<TimerIcon />}
                    label={`${activity.duration} min`}
                    size="small"
                    variant="outlined"
                  />
                  <Chip
                    icon={<LocalFireDepartmentIcon />}
                    label={`${activity.caloriesBurned} cal`}
                    size="small"
                    variant="outlined"
                    color="error"
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: "primary.main",
                    mt: "auto",
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    View Details
                  </Typography>
                  <ArrowForwardIcon sx={{ ml: 1, fontSize: 18 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ActivityList;
