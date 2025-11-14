// src/components/CardCarousel.js

import { Rating, Button, Chip, Box } from "@mui/material";

const CardCarousel = ({ cards, selectedIndex, onSelect, onViewDetails }) => {
  return (
    <>
      {/* Card list */}
      <Box
        sx={{
          display: "flex",
          overflowX: "auto",
          gap: 2,
          py: 2,
          scrollSnapType: "x mandatory",
        }}
      >
        {cards.map((card, index) => (
          <Box
            key={card.card_id}   // ✅ Unique key here
            sx={{
              minWidth: 280,
              maxWidth: 300,
              flexShrink: 0,
              p: 2,
              borderRadius: 3,
              scrollSnapAlign: "center",
              border:
                index === selectedIndex
                  ? "2px solid #1976d2"
                  : "1px solid transparent",
              boxShadow: 1,
            }}
            onClick={() => onSelect(index)}
          >
            <div className="bank-name">{card.bank_name}</div>
            <div className="card-name">{card.card_name}</div>

            <Rating
              value={Number(card.rating)}
              precision={0.1}
              readOnly
              size="small"
              sx={{ mt: 1 }}
            />

            {card.best_for && (
              <Chip
                label={card.best_for}
                size="small"
                color="primary"
                sx={{ mt: 1 }}
              />
            )}

            <div className="savings-label">Est. yearly savings</div>
            <div className="savings-value">₹{card.total_savings}</div>

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(card);
              }}
            >
              View Details
            </Button>
          </Box>
        ))}
      </Box>

      {/* Indicator Dots */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 1 }}>
        {cards.map((card, i) => (
          <Box
            key={`dot-${card.card_id}`}   // ✅ Unique key for dots too
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: i === selectedIndex ? "primary.main" : "grey.400",
            }}
          />
        ))}
      </Box>
    </>
  );
};

export default CardCarousel;
