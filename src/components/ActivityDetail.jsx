import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { getActivityDetail } from "../services/api";
import {
  Box,
  Card,
  CardContent,
  Divider,
  Typography,
  Chip,
  Button,
  CircularProgress,
  Paper,
  Grid,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import TimerIcon from "@mui/icons-material/Timer";
import DateRangeIcon from "@mui/icons-material/DateRange";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";

const ActivityDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivityDetail = async () => {
      try {
        const response = await getActivityDetail(id);
        setActivity(response.data);
        setRecommendation(response.data.recommendation);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivityDetail();
  }, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!activity) {
    return (
      <Paper sx={{ p: 4, textAlign: "center", borderRadius: 2 }}>
        <Typography variant="h6" color="error">
          Activity not found
        </Typography>
        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => navigate("/activities")}
        >
          Back to Activities
        </Button>
      </Paper>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", p: 2 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/activities")}
        sx={{ mb: 2 }}
      >
        Back to Activities
      </Button>

      {/* Activity Details Card */}
      <Card sx={{ mb: 3, borderRadius: 2, overflow: "hidden" }}>
        <CardContent>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            {activity.type} Workout
          </Typography>

          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={6}>
              <Paper
                sx={{
                  p: 2,
                  bgcolor: "primary.light",
                  borderRadius: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <TimerIcon sx={{ color: "primary.dark" }} />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Duration
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {activity.duration} minutes
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Paper
                sx={{
                  p: 2,
                  bgcolor: "error.light",
                  borderRadius: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <LocalFireDepartmentIcon sx={{ color: "error.dark" }} />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Calories Burned
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {activity.caloriesBurned} cal
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>

          <Divider sx={{ my: 2 }} />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "text.secondary",
            }}
          >
            <DateRangeIcon />
            <Typography variant="body2">
              {new Date(activity.createdAt).toLocaleString()}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* AI Recommendation Card */}
      {recommendation && (
        <Card
          sx={{
            borderRadius: 2,
            overflow: "hidden",
            borderLeft: "4px solid #1976d2",
          }}
        >
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <LightbulbIcon sx={{ color: "primary.main" }} />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                AI-Powered Recommendations
              </Typography>
            </Box>

            {/* Analysis Section */}
            <Box sx={{ mb: 3, p: 2, bgcolor: "action.hover", borderRadius: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                📊 Analysis
              </Typography>
              <Typography variant="body2" paragraph>
                {activity.recommendation}
              </Typography>
            </Box>

            {/* Improvements Section */}
            {activity?.improvements && activity.improvements.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
                >
                  <CheckCircleIcon
                    sx={{ color: "success.main", fontSize: 20 }}
                  />
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    Improvements
                  </Typography>
                </Box>
                <Box sx={{ pl: 4 }}>
                  {activity.improvements.map((improvement, index) => (
                    <Chip
                      key={index}
                      label={improvement}
                      variant="outlined"
                      color="success"
                      size="small"
                      sx={{ mr: 1, mb: 1 }}
                    />
                  ))}
                </Box>
              </Box>
            )}

            <Divider sx={{ my: 2 }} />

            {/* Suggestions Section */}
            {activity?.suggestions && activity.suggestions.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  💡 Suggestions
                </Typography>
                <Box sx={{ pl: 2 }}>
                  {activity.suggestions.map((suggestion, index) => (
                    <Typography
                      key={index}
                      variant="body2"
                      paragraph
                      sx={{ ml: 1 }}
                    >
                      • {suggestion}
                    </Typography>
                  ))}
                </Box>
              </Box>
            )}

            <Divider sx={{ my: 2 }} />

            {/* Safety Guidelines Section */}
            {activity?.safety && activity.safety.length > 0 && (
              <Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
                >
                  <WarningIcon sx={{ color: "warning.main", fontSize: 20 }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    Safety Guidelines
                  </Typography>
                </Box>
                <Box
                  sx={{
                    pl: 2,
                    bgcolor: "warning.light",
                    p: 1.5,
                    borderRadius: 1,
                  }}
                >
                  {activity.safety.map((safety, index) => (
                    <Typography
                      key={index}
                      variant="body2"
                      paragraph
                      sx={{ ml: 1 }}
                    >
                      • {safety}
                    </Typography>
                  ))}
                </Box>
              </Box>
            )}
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default ActivityDetail;
