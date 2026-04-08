const express = require('express');
const mongoose = require('mongoose');
const petRouter = require('./Routes/PetRoute')
const AdoptFormRoute = require('./Routes/AdoptFormRoute')
const cors = require('cors');
const path = require('path');
const userRouter = require('./Routes/UserRoute')
const OtpRouter = require('./Routes/OtpRoute')
const requireAuth = require('./Middleware/requireAuth')
const DashboardRouter = require('./Routes/DashboardRoute')
const PaymentRouter = require('./Routes/PaymentRoute')
const PublicPetRouter = require('./Routes/PublicPetRoute')

// Ensure .env is loaded even if the app is started from the repo root; override any env already set.
require('dotenv').config({ path: path.join(__dirname, '.env'), override: true });

const app = express();

app.use(cors());

app.use('/images', express.static(path.join(__dirname, 'images')));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use('/api', OtpRouter)
app.use(userRouter)
app.use('/dashboard', DashboardRouter)
// Public read-only pet listing
app.use(PublicPetRouter)
app.use(requireAuth)
app.use('/payments', PaymentRouter)
app.use(petRouter)
app.use('/form', AdoptFormRoute)

mongoose.connect(process.env.mongooseURL)
    .then(() => {
        console.log('Connected to DB');
        const PORT = process.env.PORT || 4000;
        app.listen(PORT, () => {
            console.log(`Listening on port ${PORT}`)
        })
    })
    .catch((err) => {
        console.error(err);
    })
