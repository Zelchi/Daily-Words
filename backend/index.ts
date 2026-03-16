import 'dotenv/config';
import 'prisma/seed';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import session from 'express-session';
import cookieParser from 'cookie-parser';

import routes from '@routes/hub';
import Error from '@shared/error';
import PaymentService from '@routes/payment/payment.services';

console.log('NODE_ENV carregado:', !!process.env.NODE_ENV);
console.log('PORT carregado:', !!process.env.PORT);
console.log('ADMIN_EMAIL carregado:', !!process.env.ADMIN_EMAIL);
console.log('DATABASE_URL carregado:', !!process.env.DATABASE_URL);
console.log('JWT_SECRET carregado:', !!process.env.JWT_SECRET);
console.log('WORKER_KEY carregado:', !!process.env.WORKER_KEY);
console.log('CORS_ORIGIN carregado:', !!process.env.CORS_ORIGIN);
console.log('GOOGLE_CLIENT_ID carregado:', !!process.env.GOOGLE_CLIENT_ID);
console.log('GOOGLE_CLIENT_SECRET carregado:', !!process.env.GOOGLE_CLIENT_SECRET);
console.log('GOOGLE_CALLBACK_URL carregado:', !!process.env.GOOGLE_CALLBACK_URL);
console.log('SESSION_SECRET carregado:', !!process.env.SESSION_SECRET);
console.log('STRIPE_SECRET_KEY', !!process.env.STRIPE_SECRET_KEY);
console.log('STRIPE_WEBHOOK_SECRET', !!process.env.STRIPE_WEBHOOK_SECRET);
console.log('STRIPE_PRICE_ID', !!process.env.STRIPE_PRICE_ID)
console.log('FRONTEND_URL', !!process.env.FRONTEND_URL)

const app = express();

// Isso aqui não coloca o middleware express.json quando for no endpoint de webhook
app.use((req, res, next) => {
    if (req.path === '/api/payment/webhook') return next();
    return express.json()(req, res, next);
});

app.use(cookieParser());

const corsOptions: cors.CorsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
    methods: [
        'GET',
        'POST',
        'PUT',
        'DELETE',
        'PATCH',
    ],
};

app.use(cors(corsOptions));

app.use(
    session({
        secret: process.env.SESSION_SECRET || 'default_secret',
        resave: false,
        saveUninitialized: true,
        cookie: {
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        },
    })
);

app.use(morgan('dev'));

app.use('/api', routes);
app.use(Error.Zod);

app.listen(process.env.PORT, () => {

    console.log('Server is running on port ', process.env.PORT);

    void (async () => {
        try {
            const result = await PaymentService.syncSubscriptionsFromStripe();
            console.log('[Stripe Sync] done:', result);
        } catch (error) {
            console.error('[Stripe Sync] failed:', error);
        }
    })();

});