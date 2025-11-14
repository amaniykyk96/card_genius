// src/pages/StartFlowPage.js
import React, { useEffect } from "react";
import {
  Container,
  Grid,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { fetchCategories } from "../api";
import RotatingCard from "../components/RotatingCard";
import CategoryTile from "../components/CategoryTile";
import { useAppState } from "../context/AppStateContext";
import { Box } from "@mui/material";

const StartFlowPage = () => {
  const navigate = useNavigate();
  const {
    categories,
    setCategories,
    selectedCategoryIds,
    setSelectedCategoryIds,
  } = useAppState();

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  useEffect(() => {
    if (categories.length > 0) return;

    setLoading(true);
    fetchCategories()
      .then((data) => setCategories(data))
      .catch(() => setError("Failed to load categories"))
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Typography sx={{ fontSize: 22, fontWeight: 700 }}>
        Start your savings journey
      </Typography>
      <Typography sx={{ fontSize: 14, color: "grey.600", mt: 1 }}>
        Choose where you spend the most
      </Typography>

      <RotatingCard />

      {loading && (
        <Box sx={{ textAlign: "center", mt: 3 }}>
          <CircularProgress />
        </Box>
      )}
      {error && (
        <Typography sx={{ color: "error.main", mt: 2 }}>{error}</Typography>
      )}

      <Grid container spacing={2} sx={{ mt: 1 }}>
        {categories.map((cat) => (
          <Grid item xs={6} key={cat.id}>
            <CategoryTile
              name={cat.name}
              selected={selectedCategoryIds.includes(cat.id)}
              onClick={() => toggle(cat.id)}
            />
          </Grid>
        ))}
      </Grid>

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3, py: 1.4 }}
        disabled={selectedCategoryIds.length === 0}
        onClick={() => navigate("/spends")}
      >
        Add Spends
      </Button>
    </Container>
  );
};

export default StartFlowPage;
