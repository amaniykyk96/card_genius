// src/pages/AddSpendsPage.js
import React, { useEffect, useRef } from "react";
import {
  Container,
  Typography,
  Slider,
  Chip,
  Card,
  CardContent,
  Stack,
  Button,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { calculateList } from "../api";
import { useAppState } from "../context/AppStateContext";

const MAX_SPEND = 100000;

const AddSpendsPage = () => {
  const navigate = useNavigate();
  const {
    categories,
    selectedCategoryIds,
    spendsByCategory,
    setSpendsByCategory,
    recommendationData,
    setRecommendationData,
  } = useAppState();

  const debounceRef = useRef(null);
  const firstRun = useRef(true);

  const selectedCategories = categories.filter((c) =>
    selectedCategoryIds.includes(c.id)
  );

  const updateSpend = (key, val) => {
    setSpendsByCategory((prev) => ({ ...prev, [key]: val }));
  };

  const bumpSpend = (key, amt) =>
    setSpendsByCategory((prev) => ({
      ...prev,
      [key]: Math.min(MAX_SPEND, (prev[key] || 0) + amt),
    }));

  const selectedKeys = selectedCategories.map((c) => c.key);

  useEffect(() => {
    if (selectedCategoryIds.length === 0) navigate("/");
  }, []);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      const active = Object.fromEntries(
        Object.entries(spendsByCategory).filter(([k]) =>
          selectedKeys.includes(k)
        )
      );

      if (!Object.keys(active).length) return;

      calculateList(active).then((data) => setRecommendationData(data));
    }, 600);

    return () => clearTimeout(debounceRef.current);
  }, [spendsByCategory]);

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
        Add your monthly spends
      </Typography>
      <Typography sx={{ color: "grey.600", mt: 1 }}>
        Adjust sliders or add quick amounts
      </Typography>

      <Stack spacing={2} sx={{ mt: 2 }}>
        {selectedCategories.map((cat) => (
          <Card key={cat.key} sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography sx={{ fontWeight: 600 }}>{cat.name}</Typography>
              <Typography sx={{ color: "grey.600", mb: 1 }}>
                Monthly spend: ₹{spendsByCategory[cat.key] || 0}
              </Typography>

              <Slider
                min={0}
                max={MAX_SPEND}
                step={500}
                value={spendsByCategory[cat.key] || 0}
                onChange={(_, v) => updateSpend(cat.key, v)}
              />

              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Chip label="+₹1k" onClick={() => bumpSpend(cat.key, 1000)} />
                <Chip label="+₹5k" onClick={() => bumpSpend(cat.key, 5000)} />
                <Chip label="+₹10k" onClick={() => bumpSpend(cat.key, 10000)} />
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Card sx={{ mt: 3, borderRadius: 3 }}>
        <CardContent>
          <Typography sx={{ color: "grey.600" }}>
            Estimated monthly savings
          </Typography>
          <Typography sx={{ fontSize: 24, fontWeight: 700 }}>
            ₹{recommendationData?.[0]?.save_monthly || 0}
          </Typography>
        </CardContent>
      </Card>

      <Divider sx={{ my: 3 }} />

      <Button
        variant="contained"
        fullWidth
        disabled={!recommendationData?.length}
        sx={{ py: 1.4 }}
        onClick={() => navigate("/cards")}
      >
        View Recommended Cards
      </Button>
    </Container>
  );
};

export default AddSpendsPage;
