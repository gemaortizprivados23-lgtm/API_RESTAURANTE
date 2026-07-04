import dotenv from "dotenv";
import app from "./src/app.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("================================");
    console.log("🚀 API REST RESTAURANTE");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("================================");
});