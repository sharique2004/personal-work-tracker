require('dotenv/config');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const issuesRouter = require('./routes/issues');
const projectsRouter = require('./routes/projects');
const habitsRouter = require('./routes/habits');

const app = express();

app.use(morgan('combined'));
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/issues', issuesRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/habits', habitsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
