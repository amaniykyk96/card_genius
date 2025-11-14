// src/pages/RecommendedCardsPage.js
import React from "react";
import { Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppState } from "../context/AppStateContext";
import CardCarousel from "../components/CardCarousel";

const RecommendedCardsPage = () => {
  const navigate = useNavigate();
  const { recommendationData } = useAppState();

  const cards = recommendationData || [];
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  if (!cards.length) {
    navigate("/spends");
    return null;
  }

  const handleViewDetails = (card) => {
    navigate(`/cards/${card.card_id}`);   // ✅ Send user to details page
  };

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
        Recommended Cards
      </Typography>
      <Typography sx={{ color: "grey.600", mt: 1 }}>
        Based on your monthly spends
      </Typography>

      <Typography sx={{ mt: 3, color: "grey.600" }}>
        Estimated monthly savings
      </Typography>
      <Typography sx={{ fontSize: 26, fontWeight: 700 }}>
        ₹{cards[0]?.save_monthly}
      </Typography>

      <CardCarousel
        cards={cards}
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
        onViewDetails={handleViewDetails}   // ⬅ FIXED
      />

      <Button
        variant="outlined"
        fullWidth
        sx={{ mt: 3, py: 1.4 }}
        onClick={() => navigate("/spends")}
      >
        Adjust Spends
      </Button>
    </Container>
  );
};

export default RecommendedCardsPage;
