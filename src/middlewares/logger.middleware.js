// Please don't change the pre-written code
// Import the necessary modules here
import fs from 'fs';
// Write your code here

export const loggerMiddleware = async (req, res, next) => {
  // Write your code here
  if (req.url.startsWith('/api/user')) {
    
    // 2. Prepare the log data
    // Format: Timestamp, URL, and Body
    const logData = `\n ${new Date().toString()} \n req.url: ${req.url} \n req.body: ${JSON.stringify(req.body)}`;
    
    try {
      // 3. Append the log data to log.txt
      // We use appendFileSync or fs.promises.appendFile to ensure data isn't overwritten
      fs.appendFileSync('log.txt', logData);
    } catch (err) {
      console.error("Error writing to log file:", err);
    }
  }

  // 4. Always call next() to ensure the request moves to the next middleware/controller
  next();
};
export default loggerMiddleware;
