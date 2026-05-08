# EyeStress 👀

EyeStress is a web application designed to help individuals build healthier screen habits, reduce digital eye strain, and perform simple visual exercises to relax eye muscles.

## The Problem
In today's digital age, many of us spend long hours staring at screens—be it computers, tablets, or smartphones. This continuous exposure without proper breaks leads to **Digital Eye Strain (Computer Vision Syndrome)**. Symptoms include dry eyes, blurred vision, headaches, and neck or shoulder pain. One of the main culprits is the lack of blinking and sustained focus on a near object, which fatigues the eye muscles.

## The Solution
EyeStress provides a simple, aesthetically soothing platform that encourages users to follow the **20-20-20 Rule**: *Every 20 minutes, look at something 20 feet away for 20 seconds.* 

Additionally, the app offers guided visual exercises to relax eye muscles and improve tracking and focus.

## Key Features
- **20-20-20 Timer:** A built-in, easy-to-use timer that runs for 20 minutes and reminds you to take a 20-second break.
- **Browser Notifications:** Desktop notifications alert you when it's time to take a break or get back to work.
- **Guided Eye Workouts:** Smooth, animated visual exercises (Figure-8 Tracking and Near-Far Focus) to help relax and train your eye muscles.
- **Soothing UI:** Designed with a dark, warm color palette (glassmorphism style) to act as a built-in blue light filter, ensuring the app itself doesn't contribute to eye strain.

## Tech Stack
- **Backend:** Python, Flask
- **Frontend:** HTML5, Vanilla CSS3 (for animations and styling), JavaScript (for timer and notification logic)

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/varunmax7/EyeStress.git
   cd EyeStress
   ```

2. **Set up a Virtual Environment:**
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Application:**
   ```bash
   python app.py
   ```

5. **Access the App:**
   Open your browser and navigate to `http://127.0.0.1:5000`.

## Documentation
- `app.py`: The entry point for the Flask application. It serves the main HTML template.
- `templates/index.html`: The main user interface, divided into the Timer and Workouts sections.
- `static/css/style.css`: Contains the global styles, glassmorphism UI rules, custom responsive layouts, and keyframe animations for the eye exercises.
- `static/js/script.js`: Handles tab switching, the 20-20-20 countdown timer, progress ring calculations, browser notifications, and triggers for the workout animations.

## License
MIT License
