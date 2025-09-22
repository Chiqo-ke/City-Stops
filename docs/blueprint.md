# **App Name**: City StopSync

## Core Features:

- Offline Data Collection: Collect bus stop data (name, aliases, location, PSV type, routes, photos, and other relevant details) while offline, ensuring data persistence.
- GPS Data Capture: Automatically capture GPS coordinates (latitude, longitude) and accuracy (in meters) using the device's location services.
- Photo Capture & Storage: Capture and store photos of bus stops with metadata (file path, checksum, dimensions, timestamp).
- Data Validation: Enforce validation rules for required fields, coordinate validity, GPS accuracy, and photo metadata. Warn users if the data they are inputting is questionable, providing the LLM a tool for assessment before allowing the save, upload, and sync functionality to complete.
- Offline Sync Queue: Maintain a local queue of pending records for synchronization with the server when online.
- Batch Upload & Deduplication: Upload data in batches and deduplicate photos based on their checksums to optimize bandwidth usage.
- Collector ID and Device ID auto assignment: Automatically assigns Collector ID and Device ID, based on which of the 6 fixed devices are logged into the app.

## Style Guidelines:

- Primary color: #3B82F6 (vibrant blue), inspired by the modern and efficient aspects of public transportation in Nairobi, but not in a cliché way. Blue conveys trust, safety, and reliability, important factors for the app's usability.
- Background color: #E5E7EB (light gray), to offer a clean and unobtrusive backdrop that ensures legibility and puts the focus on the app’s content.
- Accent color: #60A5FA (a lighter, less saturated blue), analogous to the primary hue, which will offer affordances to the users
- Font: 'PT Sans', a humanist sans-serif for a modern yet welcoming feel, suitable for both headlines and body text.
- Simple, clear icons to represent different PSV types and route attributes.
- Clean and intuitive layout with a focus on ease of data entry and photo capture.
- Subtle animations for data saving and synchronization to provide user feedback.