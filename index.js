import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import helmet from 'helmet'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from './config/swagger.js'
import connectDB from './config/connectDB.js'
import authRoutes from './route/authRoutes.js'
import errorHandler from './middleware/errorHandler.js'
import userRoutes from './route/userRoutes.js'
import adminRoutes from './route/adminRoutes.js'
import batchRoutes from './route/batchRoutes.js'
import batchAssignmentRoutes from './route/batchAssignmentRoutes.js'
import upskillRoutes from './route/upskillRoutes.js'
import reportRoutes from './route/reportRoutes.js'
import dashboardRoutes from './route/dashboardRoutes.js'


const app = express()
app.use(cors({
    credentials : true,
    origin : process.env.FRONTEND_URL
}))
app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))
app.use(helmet({
    crossOriginResourcePolicy : false
}))

const PORT = process.env.PORT || 8080;

// Swagger UI route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));

// Swagger JSON endpoint
app.get('/swagger.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.json(swaggerSpec);
});

app.get("/",(request,response)=>{
    ///server to client
    response.json({
        message : "Server is running " + PORT
    })
})

// Mount routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/batches', batchRoutes)
app.use('/api/batch-assignments', batchAssignmentRoutes)
app.use('/api/upskills', upskillRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/dashboard', dashboardRoutes)

// Error handler (should be last middleware)
app.use(errorHandler)


connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("Server is running",PORT)
    })
})

