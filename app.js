const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const methodOverride = require('method-override');
const session = require('express-session');
const flash = require('connect-flash');
const cors = require('cors');
const path = require('path');
const { requireAuth, checkUser } = require('./server/authMiddleware/authMiddleware');
// const cloudinary = require('cloudinary').v2;

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

const PORT = process.env.PORT || 6500;

// Cloudinary configuration
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// Middlewares
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors());
app.use(methodOverride('_method'));
app.use(
  session({
    secret: 'piuscandothis',
    resave: false,
    saveUninitialized: false,
  })
);
app.use(flash());

// Set view engine
app.set('view engine', 'ejs');

// DB config
const db = 'mongodb+srv://marcelpolocha1:081358pius@cluster0.f9a85hv.mongodb.net/digitalssfox';
mongoose
  .connect(db)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log(err));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  req.flash('error', err.message || 'Something went wrong!');
  res.redirect('back');
});

// Middleware to pass flash messages to views
app.use((req, res, next) => {
  res.locals.messages = req.flash();
  next();
});

// Socket.IO logic
const Chat = require('./server/Model/Chat');
const User = require('./server/Model/User');

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('joinChat', async ({ userId }) => {
    socket.join(userId);
    console.log(`User ${userId} joined chat`);

    // Load previous messages
    const chat = await Chat.findOne({ user: userId }).populate('user');
    if (chat) {
      socket.emit('loadMessages', chat.messages);
    }
  });

  socket.on('sendMessage', async ({ userId, content, image }) => {
    try {
      let chat = await Chat.findOne({ user: userId });
      if (!chat) {
        chat = new Chat({ user: userId, messages: [] });
      }

      const message = {
        sender: 'user',
        content,
        image,
        timestamp: new Date(),
      };

      chat.messages.push(message);
      await chat.save();

      // Emit to user
      io.to(userId).emit('newMessage', message);

      // Emit to admin (assuming admin is in a room called 'admin')
      io.to('admin').emit('newMessage', { userId, message });
    } catch (err) {
      console.error(err);
    }
  });

  socket.on('adminJoin', () => {
    socket.join('admin');
    console.log('Admin joined chat');
  });

  socket.on('adminSendMessage', async ({ userId, content, image }) => {
    try {
      let chat = await Chat.findOne({ user: userId });
      if (!chat) {
        chat = new Chat({ user: userId, messages: [] });
      }

      const message = {
        sender: 'admin',
        content,
        image,
        timestamp: new Date(),
      };

      chat.messages.push(message);
      await chat.save();

      // Emit to user
      io.to(userId).emit('newMessage', message);

      // Emit to admin
      io.to('admin').emit('newMessage', { userId, message });
    } catch (err) {
      console.error(err);
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

app.use(checkUser);
app.use('/', require('./server/Route/indexRoute'));
app.use('/', requireAuth, require('./server/Route/userRoute'));
app.use('/', requireAuth, require('./server/Route/adminRoute'));

server.listen(PORT, () => console.log(`Server running on ${PORT}`));