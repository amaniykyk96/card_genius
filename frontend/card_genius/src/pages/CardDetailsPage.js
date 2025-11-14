// src/pages/CardDetailsPage.js
import React from "react";
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Rating,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useAppState } from "../context/AppStateContext";

const CardDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { recommendationData } = useAppState();

  const card = recommendationData?.find(
    (c) => String(c.card_id) === String(id)
  );

  if (!card) return null;

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Button variant="text" onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        ← Back
      </Button>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography sx={{ color: "grey.600" }}>{card.bank_name}</Typography>
          <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
            {card.card_name}
          </Typography>

          <Rating
            value={Number(card.rating)}
            readOnly
            precision={0.1}
            size="small"
            sx={{ mt: 1 }}
          />

          <Typography sx={{ mt: 2, color: "grey.600" }}>
            Net yearly savings
          </Typography>
          <Typography sx={{ fontSize: 26, fontWeight: 700 }}>
            ₹{card.net_savings}
          </Typography>
        </CardContent>
      </Card>

      <Typography sx={{ mt: 3, fontWeight: 700 }}>Best For</Typography>
      <Typography sx={{ mt: 1 }}>{card.best_for}</Typography>

      <Typography sx={{ mt: 3, fontWeight: 700 }}>Annual Fee</Typography>
      <Typography sx={{ mt: 1 }}>₹{card.annual_fee}</Typography>

      <Typography sx={{ mt: 3, fontWeight: 700 }}>
        Category-wise savings
      </Typography>
      {Object.entries(card.category_savings).map(([k, v]) => (
        <Typography key={k} sx={{ ml: 2, mt: 1 }}>
          • {k}: {v}%
        </Typography>
      ))}

      <Button variant="contained" fullWidth sx={{ mt: 4, py: 1.4 }}>
        Apply
      </Button>

      <Button
        variant="outlined"
        fullWidth
        sx={{ mt: 2, py: 1.4 }}
        onClick={() => navigate("/cards")}
      >
        View Other Cards
      </Button>
    </Container>
  );
};

export default CardDetailsPage;