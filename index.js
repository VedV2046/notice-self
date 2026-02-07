import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware to parse POST data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set EJS as the templating engine to render your index.ejs file [cite: 1]
app.set('view engine', 'ejs');

// Serve static files (like your index.css) from the current directory [cite: 1]
app.use(express.static(path.join(__dirname)));

// Helper function to get border color based on category
const getCategoryColor = (category) => {
    const colorMap = {
        "Exam": "#1f69ff",      
        "Event": "#aa00ff",     
        "General": "#00ff22",   
        "Urgent": "#ff1900",    
        "Holiday": "#ff9d00"    
    };
    return colorMap[category] || "#3498db"; // Default blue
};

// Array to store notifications (starts empty, populated only when posted)
const notifications = [];

// Route for the Home Page [cite: 1, 3]
app.get('/', (req, res) => {
    // Filter notifications based on category query parameter
    const category = req.query.category;
    let filteredNotifications = notifications;
    
    if (category && category !== 'All') {
        filteredNotifications = notifications.filter(n => n.category === category);
    }
    
    // We pass the notification data and a title to the EJS template [cite: 7, 9]
    res.render("index.ejs", { 
        appName: "PUNE ENGG COLLEGE", 
        notifications: filteredNotifications,
        getCategoryColor: getCategoryColor,
        selectedCategory: category || 'All'
    });
});

// Route to display the post notification form
app.get('/post-notification', (req, res) => {
    res.render("post-notification.ejs", { appName: "PUNE ENGG COLLEGE" });
});

// Route to handle posting a new notification
app.post('/post-notification', (req, res) => {
    const {title, category, content  } = req.body;
    if (title && category && content ) {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        const formattedDate = `${day}/${month}/${year}`;
        
        const newNotification = {
            id: notifications.length + 1,
            title: title,
            category: category,
            content: content,
            date: formattedDate
        };
        notifications.unshift(newNotification);
    }
    res.redirect('/');

    console.log("BODY:", req.body);
    console.log("NOTIFICATIONS:", notifications);

});

// Logic for the AI Summary button (example API endpoint) [cite: 8]
app.get('/api/ai-summary', (req, res) => {
    const summary = "AI Summary: All exams are on track, and campus events are peaking this week.";
    res.json({ message: summary });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
