// Import routes
const cardRoutes = require("./routes/cardRoutes");

module.exports = function(app) {
    app.use("/api/v1", cardRoutes);
}