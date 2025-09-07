import express, { Request, Response } from 'express';
import cardRoutes from './routes/cards';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/cards', cardRoutes);


// Route to check if the server is running
app.get('/', (req: Request, res: Response) => {
    res.send('Hello, TypeScript Express!');
  });

  //Start the server
  app.listen(port, () => {
    console.log(`Server running at this http://localhost:${port}`);
  });

